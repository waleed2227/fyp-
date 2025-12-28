# db_handler.py - MySQL Database Handler
import mysql.connector
from mysql.connector import Error
import json
import logging
from config import MYSQL_CONFIG

logger = logging.getLogger(__name__)

class MySQLProjectStore:
    def __init__(self):
        self.config = MYSQL_CONFIG
        self.connection = None
        self.connect()
    
    def connect(self):
        """Establish MySQL connection"""
        try:
            self.connection = mysql.connector.connect(
                host=self.config['host'],
                port=self.config['port'],
                user=self.config['user'],
                password=self.config['password'],
                database=self.config['database']
            )
            if self.connection.is_connected():
                logger.info(f"✅ Connected to MySQL database: {self.config['database']}")
                return True
        except Error as e:
            logger.error(f"❌ MySQL Connection Error: {e}")
            return False
    
    def ensure_connection(self):
        """Ensure connection is active"""
        if not self.connection or not self.connection.is_connected():
            self.connect()
    
    def get_all(self):
        """Fetch all projects from MySQL"""
        self.ensure_connection()
        try:
            cursor = self.connection.cursor(dictionary=True)
            cursor.execute(f"SELECT * FROM {self.config['table']}")
            projects = cursor.fetchall()
            cursor.close()
            
            # Convert to format expected by the app
            formatted_projects = []
            for proj in projects:
                formatted_projects.append({
                    'id': proj['project_id'],
                    'title': proj['project_title'],
                    'summary': proj['project_summary'],
                    'domain': proj.get('application_scope', 'Unclassified'),
                    'coreTechnology': self._parse_technologies(proj.get('technologies', '')),
                    'targetUsers': ['General'],  # Can be extended
                    'keywords': []  # Can be extracted from summary
                })
            
            logger.info(f"📚 Loaded {len(formatted_projects)} projects from MySQL")
            return formatted_projects
        except Error as e:
            logger.error(f"Error fetching projects: {e}")
            return []
    
    def add_project(self, project_data):
        """Add new project to MySQL"""
        self.ensure_connection()
        try:
            cursor = self.connection.cursor()
            
            # Map app format to MySQL schema
            title = project_data.get('title', '')
            summary = project_data.get('summary', '')
            technologies = self._format_technologies(project_data.get('coreTechnology', []))
            scope = project_data.get('domain', 'Unclassified')
            
            query = f"""
                INSERT INTO {self.config['table']} 
                (project_title, project_summary, technologies, application_scope)
                VALUES (%s, %s, %s, %s)
            """
            cursor.execute(query, (title, summary, technologies, scope))
            self.connection.commit()
            
            new_id = cursor.lastrowid
            cursor.close()
            
            logger.info(f"✅ Added project to MySQL: {title} (ID: {new_id})")
            return new_id
        except Error as e:
            logger.error(f"Error adding project: {e}")
            return None
    
    def add_structured_project(self, project_id, title, technologies, summary, scope):
        """Add project with all fields provided (no NLP extraction)"""
        self.ensure_connection()
        try:
            cursor = self.connection.cursor()
            
            # Format technologies if it's a list
            if isinstance(technologies, list):
                technologies = ', '.join(technologies)
            
            query = f"""
                INSERT INTO {self.config['table']} 
                (project_id, project_title, technologies, project_summary, application_scope)
                VALUES (%s, %s, %s, %s, %s)
            """
            cursor.execute(query, (project_id, title, technologies, summary, scope))
            self.connection.commit()
            cursor.close()
            
            logger.info(f"✅ Added structured project: {title}")
            return True
        except Error as e:
            logger.error(f"Error adding structured project: {e}")
            return False
    
    def _parse_technologies(self, tech_str):
        """Parse technologies from database (could be JSON or CSV)"""
        if not tech_str:
            return []
        
        # Try parsing as JSON first
        try:
            return json.loads(tech_str)
        except:
            # Otherwise split by comma
            return [t.strip() for t in tech_str.split(',') if t.strip()]
    
    def _format_technologies(self, tech_list):
        """Format technologies for storage (as CSV for now)"""
        if isinstance(tech_list, list):
            return ', '.join(tech_list)
        return str(tech_list)
    
    def close(self):
        """Close MySQL connection"""
        if self.connection and self.connection.is_connected():
            self.connection.close()
            logger.info("MySQL connection closed")
