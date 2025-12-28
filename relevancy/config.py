# config.py - Database Configuration
import os

# MySQL Configuration
MYSQL_CONFIG = {
    'host': os.getenv('MYSQL_HOST', 'localhost'),
    'port': int(os.getenv('MYSQL_PORT', 3306)),
    'user': os.getenv('MYSQL_USER', 'root'),
    'password': os.getenv('MYSQL_PASSWORD', '12345678'),
    'database': os.getenv('MYSQL_DATABASE', 'fyp_projects_db'),
    'table': os.getenv('MYSQL_TABLE', 'projects')
}

# Table Schema
PROJECT_SCHEMA = {
    'project_id': 'INT AUTO_INCREMENT PRIMARY KEY',
    'project_title': 'VARCHAR(500)',
    'technologies': 'TEXT',  # JSON or comma-separated
    'project_summary': 'TEXT',
    'application_scope': 'VARCHAR(500)'
}
