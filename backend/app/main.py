from fastapi import FastAPI
from app.routes import facta

app = FastAPI(title="Minha API")

app.include_router(facta.router)
