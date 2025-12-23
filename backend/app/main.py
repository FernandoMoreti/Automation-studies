from fastapi import FastAPI
from app.routes import facta, bmg

app = FastAPI(title="Minha API")

app.include_router(facta.router)
app.include_router(bmg.router)
