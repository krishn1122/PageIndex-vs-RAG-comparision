import os
from pathlib import Path
from dotenv import load_dotenv

load_dotenv()

class Settings:
    PAGEINDEX_API_KEY: str = os.getenv("PAGEINDEX_API_KEY")
    OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY")
    
    UPLOAD_DIR: Path = Path("uploads")
    
    CORS_ORIGINS: list = [
        "http://localhost:5173", 
        "http://localhost:3000",
        "http://127.0.0.1:35735",
        "http://127.0.0.1:5173"
    ]
    
    def __init__(self):
        self.UPLOAD_DIR.mkdir(exist_ok=True)

settings = Settings()
