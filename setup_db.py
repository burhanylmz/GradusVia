
import mysql.connector
from mysql.connector import Error
import os

def create_database(host_name, user_name, user_password, db_name):
    connection = None
    try:
        connection = mysql.connector.connect(
            host=host_name,
            user=user_name,
            passwd=user_password
        )
        print("MySQL Database connection successful")
        cursor = connection.cursor()
        try:
            cursor.execute(f"CREATE DATABASE IF NOT EXISTS {db_name}")
            print(f"Database {db_name} created successfully")
        except Error as err:
            print(f"Error: '{err}'")
    except Error as err:
        print(f"Error: '{err}'")
    finally:
        if connection and connection.is_connected():
            connection.close()

def execute_sql_file(filename, host_name, user_name, user_password, db_name):
    connection = None
    try:
        connection = mysql.connector.connect(
            host=host_name,
            user=user_name,
            passwd=user_password,
            database=db_name
        )
        cursor = connection.cursor()
        
        with open(filename, 'r', encoding='utf-8') as fd:
            sql_file = fd.read()
            
        sql_commands = sql_file.split(';')
        
        for command in sql_commands:
            try:
                if command.strip() != '':
                    cursor.execute(command)
            except Error as msg:
                print(f"Command skipped: {msg}")
                
        connection.commit()
        print("SQL file executed successfully")
        
    except Error as err:
        print(f"Error: '{err}'")
    finally:
        if connection and connection.is_connected():
            connection.close()

if __name__ == "__main__":
    HOST = "localhost"
    USER = "root"
    PASSWORD = "abc2003"
    DB_NAME = "gradusvia_db"
    SQL_FILE = "backend/database.sql"

    print("Creating database...")
    create_database(HOST, USER, PASSWORD, DB_NAME)
    
    print("Importing schema...")
    execute_sql_file(SQL_FILE, HOST, USER, PASSWORD, DB_NAME)
