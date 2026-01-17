import mysql.connector
import sys

def migrate():
    try:
        # Connect without database first to create it if needed (though we use existing)
        db = mysql.connector.connect(
            host="localhost",
            user="root",
            password="abc2003",
            database="gradusvia_db"
        )
        cursor = db.cursor()
        
        # Read the SQL file
        with open("migrate_yks.sql", "r", encoding="utf-8") as f:
            sql_content = f.read()
            
        # Execute each statement
        # Note: mysql.connector doesn't support multiple statements at once by default nicely without multi=True
        # Simpler approach: manual split or use multi=True
        
        # Execute each statement manually
        statements = sql_content.split(';')
        
        for statement in statements:
            if statement.strip():
                cursor.execute(statement)
            
        db.commit()
        print("Migration successful: Database populated with 100 Turkish YKS personas.")
        
    except mysql.connector.Error as err:
        print(f"Error: {err}")
        sys.exit(1)
    except Exception as e:
        print(f"General Error: {e}")
        sys.exit(1)
    finally:
        if 'db' in locals() and db.is_connected():
            cursor.close()
            db.close()

if __name__ == "__main__":
    migrate()
