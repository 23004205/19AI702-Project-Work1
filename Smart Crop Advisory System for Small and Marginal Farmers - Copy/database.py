import os
import sqlite3

# Try importing MySQL drivers
MYSQL_AVAILABLE = False
try:
    import mysql.connector
    MYSQL_AVAILABLE = True
    MYSQL_DRIVER = 'mysql.connector'
except ImportError:
    try:
        import pymysql
        pymysql.install_as_MySQLdb()
        import mysql.connector
        MYSQL_AVAILABLE = True
        MYSQL_DRIVER = 'pymysql'
    except ImportError:
        MYSQL_AVAILABLE = False

DB_HOST = os.getenv("MYSQL_HOST", "127.0.0.1")
DB_USER = os.getenv("MYSQL_USER", "root")
DB_PASS = os.getenv("MYSQL_PASSWORD", "123@123")
DB_NAME = os.getenv("MYSQL_DB", "smart_crop_db")
DB_PORT = int(os.getenv("MYSQL_PORT", "3306"))

SQLITE_PATH = os.path.join(os.path.dirname(__file__), 'smart_crop.db')

class DictRow(dict):
    """Dict wrapper allowing attribute access like row['key'] or row.key"""
    def __getattr__(self, name):
        try:
            return self[name]
        except KeyError:
            raise AttributeError(name)

class MySQLDictCursorWrapper:
    """Wrapper around MySQL cursor to return dict rows."""
    def __init__(self, cursor):
        self.cursor = cursor

    def fetchone(self):
        row = self.cursor.fetchone()
        if row is None:
            return None
        if isinstance(row, dict):
            return DictRow(row)
        return row

    def fetchall(self):
        rows = self.cursor.fetchall()
        if isinstance(rows, list):
            return [DictRow(r) if isinstance(r, dict) else r for r in rows]
        return rows

class DBConnectionWrapper:
    def __init__(self, conn, is_mysql=False):
        self.conn = conn
        self.is_mysql = is_mysql

    def cursor(self):
        if self.is_mysql:
            cursor = self.conn.cursor(dictionary=True)
            return MySQLDictCursorWrapper(cursor)
        else:
            return self.conn.cursor()

    def execute(self, sql, params=()):
        if self.is_mysql:
            sql_mysql = sql.replace('?', '%s')
            cursor = self.conn.cursor(dictionary=True)
            cursor.execute(sql_mysql, params)
            return MySQLDictCursorWrapper(cursor)
        else:
            return self.conn.execute(sql, params)

    def commit(self):
        self.conn.commit()

    def close(self):
        self.conn.close()

def get_db_connection():
    """Attempts MySQL connection with credentials root:123@123; falls back to SQLite if MySQL unavailable."""
    if MYSQL_AVAILABLE:
        try:
            conn = mysql.connector.connect(
                host=DB_HOST,
                user=DB_USER,
                password=DB_PASS,
                database=DB_NAME,
                port=DB_PORT
            )
            conn.autocommit = True
            return DBConnectionWrapper(conn, is_mysql=True)
        except Exception as e:
            # If database smart_crop_db does not exist, try creating it
            try:
                temp_conn = mysql.connector.connect(
                    host=DB_HOST,
                    user=DB_USER,
                    password=DB_PASS,
                    port=DB_PORT
                )
                temp_conn.autocommit = True
                cursor = temp_conn.cursor()
                cursor.execute(f"CREATE DATABASE IF NOT EXISTS {DB_NAME} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci")
                temp_conn.close()

                conn = mysql.connector.connect(
                    host=DB_HOST,
                    user=DB_USER,
                    password=DB_PASS,
                    database=DB_NAME,
                    port=DB_PORT
                )
                conn.autocommit = True
                return DBConnectionWrapper(conn, is_mysql=True)
            except Exception as e2:
                print(f"⚠️ MySQL connection fallback to SQLite: {e2}")

    # SQLite fallback
    conn = sqlite3.connect(SQLITE_PATH)
    conn.row_factory = sqlite3.Row
    return DBConnectionWrapper(conn, is_mysql=False)

def init_db():
    conn = get_db_connection()
    
    # 1. Users Table
    if conn.is_mysql:
        conn.execute('''
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id VARCHAR(100) NOT NULL UNIQUE,
                email VARCHAR(150),
                phone VARCHAR(50),
                password_hash VARCHAR(255),
                full_name VARCHAR(100),
                auth_provider VARCHAR(20) DEFAULT 'local',
                avatar_url TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
        ''')
    else:
        conn.execute('''
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id TEXT UNIQUE NOT NULL,
                email TEXT,
                phone TEXT,
                password_hash TEXT,
                full_name TEXT,
                auth_provider TEXT DEFAULT 'local',
                avatar_url TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        ''')

    # 2. Farmer Profiles Table
    if conn.is_mysql:
        conn.execute('''
            CREATE TABLE IF NOT EXISTS farmer_profiles (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id VARCHAR(100) DEFAULT 'default_user',
                name VARCHAR(100) NOT NULL,
                location VARCHAR(150) DEFAULT 'Punjab, India',
                state VARCHAR(100) DEFAULT 'Punjab',
                district VARCHAR(100) DEFAULT 'Ludhiana',
                latitude DOUBLE DEFAULT 30.9009,
                longitude DOUBLE DEFAULT 75.8573,
                land_size_acres DOUBLE DEFAULT 2.5,
                main_crop VARCHAR(100) DEFAULT 'Wheat',
                preferred_language VARCHAR(10) DEFAULT 'en',
                is_active INT DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
        ''')
    else:
        conn.execute('''
            CREATE TABLE IF NOT EXISTS farmer_profiles (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id TEXT DEFAULT 'default_user',
                name TEXT NOT NULL,
                location TEXT DEFAULT 'Punjab, India',
                state TEXT DEFAULT 'Punjab',
                district TEXT DEFAULT 'Ludhiana',
                latitude REAL DEFAULT 30.9009,
                longitude REAL DEFAULT 75.8573,
                land_size_acres REAL DEFAULT 2.5,
                main_crop TEXT DEFAULT 'Wheat',
                preferred_language TEXT DEFAULT 'en',
                is_active INTEGER DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        ''')

    # 3. Crop Plans Table
    if conn.is_mysql:
        conn.execute('''
            CREATE TABLE IF NOT EXISTS crop_plans (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id VARCHAR(100) DEFAULT 'default_user',
                farmer_id INT DEFAULT 1,
                nitrogen DOUBLE,
                phosphorus DOUBLE,
                potassium DOUBLE,
                ph DOUBLE,
                soil_type VARCHAR(50),
                season VARCHAR(50),
                recommended_crop VARCHAR(100),
                confidence_score DOUBLE,
                expected_yield_per_acre DOUBLE,
                projected_revenue_inr DOUBLE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
        ''')
    else:
        conn.execute('''
            CREATE TABLE IF NOT EXISTS crop_plans (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id TEXT DEFAULT 'default_user',
                farmer_id INTEGER DEFAULT 1,
                nitrogen REAL,
                phosphorus REAL,
                potassium REAL,
                ph REAL,
                soil_type TEXT,
                season TEXT,
                recommended_crop TEXT,
                confidence_score REAL,
                expected_yield_per_acre REAL,
                projected_revenue_inr REAL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        ''')

    # 4. Disease Scans Table
    if conn.is_mysql:
        conn.execute('''
            CREATE TABLE IF NOT EXISTS disease_scans (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id VARCHAR(100) DEFAULT 'default_user',
                farmer_id INT DEFAULT 1,
                crop_name VARCHAR(100),
                disease_detected VARCHAR(150),
                confidence DOUBLE,
                severity VARCHAR(50),
                organic_treatment TEXT,
                chemical_treatment TEXT,
                image_path TEXT,
                scanned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
        ''')
    else:
        conn.execute('''
            CREATE TABLE IF NOT EXISTS disease_scans (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id TEXT DEFAULT 'default_user',
                farmer_id INTEGER DEFAULT 1,
                crop_name TEXT,
                disease_detected TEXT,
                confidence REAL,
                severity TEXT,
                organic_treatment TEXT,
                chemical_treatment TEXT,
                image_path TEXT,
                scanned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        ''')

    # 5. Price Alerts Table
    if conn.is_mysql:
        conn.execute('''
            CREATE TABLE IF NOT EXISTS price_alerts (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id VARCHAR(100) DEFAULT 'default_user',
                farmer_id INT DEFAULT 1,
                crop_name VARCHAR(100),
                target_price DOUBLE,
                mandi_name VARCHAR(150),
                is_active INT DEFAULT 1,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
        ''')
    else:
        conn.execute('''
            CREATE TABLE IF NOT EXISTS price_alerts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id TEXT DEFAULT 'default_user',
                farmer_id INTEGER DEFAULT 1,
                crop_name TEXT,
                target_price REAL,
                mandi_name TEXT,
                is_active INTEGER DEFAULT 1,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        ''')

    # 6. Chat Messages Table
    if conn.is_mysql:
        conn.execute('''
            CREATE TABLE IF NOT EXISTS chat_messages (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id VARCHAR(100) DEFAULT 'default_user',
                farmer_id INT DEFAULT 1,
                sender VARCHAR(50),
                message TEXT,
                language VARCHAR(10),
                timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
        ''')
    else:
        conn.execute('''
            CREATE TABLE IF NOT EXISTS chat_messages (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id TEXT DEFAULT 'default_user',
                farmer_id INTEGER DEFAULT 1,
                sender TEXT,
                message TEXT,
                language TEXT,
                timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        ''')

    # Migration check for adding missing columns to existing tables
    try:
        if conn.is_mysql:
            conn.execute("ALTER TABLE users ADD COLUMN phone VARCHAR(50)")
        else:
            conn.execute("ALTER TABLE users ADD COLUMN phone TEXT")
    except Exception:
        pass

    tables_to_migrate = ['farmer_profiles', 'crop_plans', 'disease_scans', 'price_alerts', 'chat_messages']
    for tbl in tables_to_migrate:
        try:
            if conn.is_mysql:
                conn.execute(f"ALTER TABLE {tbl} ADD COLUMN user_id VARCHAR(100) DEFAULT 'default_user'")
            else:
                conn.execute(f"ALTER TABLE {tbl} ADD COLUMN user_id TEXT DEFAULT 'default_user'")
        except Exception:
            pass
        try:
            if conn.is_mysql:
                conn.execute(f"ALTER TABLE {tbl} ADD COLUMN farmer_id INT DEFAULT 1")
            else:
                conn.execute(f"ALTER TABLE {tbl} ADD COLUMN farmer_id INTEGER DEFAULT 1")
        except Exception:
            pass



    # Seed Default Demo Users if missing
    try:
        from werkzeug.security import generate_password_hash
        default_users = [
            ('farmer123', 'farmer123@krishi.com', generate_password_hash('farmer123'), 'Kisan Samriddhi', 'local', ''),
            ('ramesh_reddy', 'ramesh.reddy@krishi.com', generate_password_hash('ramesh123'), 'Ramesh Reddy', 'local', '')
        ]
        for du in default_users:
            existing_user = conn.execute("SELECT id FROM users WHERE user_id = ?", (du[0],)).fetchone()
            if not existing_user:
                conn.execute('''
                    INSERT INTO users (user_id, email, password_hash, full_name, auth_provider, avatar_url)
                    VALUES (?, ?, ?, ?, ?, ?)
                ''', du)
    except Exception as u_err:
        print(f"User seed warning: {u_err}")

    # Seed Default Profiles if empty

    cursor = conn.execute("SELECT COUNT(*) as count FROM farmer_profiles")
    count_row = cursor.fetchone()
    count = 0
    if count_row:
        if isinstance(count_row, dict) and 'count' in count_row:
            count = count_row['count']
        elif hasattr(count_row, '__getitem__'):
            try:
                count = count_row['count']
            except Exception:
                count = count_row[0]

    if count == 0:
        default_profiles = [
            ('default_user', 'Ramesh Reddy', 'Guntur, Andhra Pradesh', 'Andhra Pradesh', 'Guntur', 3.5, 'Chili & Cotton', 'te', 1),
            ('default_user', 'S. Murugan', 'Thanjavur, Tamil Nadu', 'Tamil Nadu', 'Thanjavur', 2.0, 'Paddy / Rice', 'ta', 0),
            ('default_user', 'Rajesh Kumar', 'Ludhiana, Punjab', 'Punjab', 'Ludhiana', 4.0, 'Wheat & Paddy', 'en', 0),
            ('default_user', 'Ramcharan Sharma', 'Agra, Uttar Pradesh', 'Uttar Pradesh', 'Agra', 2.5, 'Potato & Mustard', 'hi', 0)
        ]
        for dp in default_profiles:
            conn.execute('''
                INSERT INTO farmer_profiles (user_id, name, location, state, district, land_size_acres, main_crop, preferred_language, is_active)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            ''', dp)

    conn.commit()
    conn.close()

if __name__ == '__main__':
    init_db()
    print("Database initialized successfully!")

