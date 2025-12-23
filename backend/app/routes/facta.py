from fastapi import APIRouter, BackgroundTasks
from app.services.facta_service import extrair_facta

router = APIRouter(
    prefix="/automation",
    tags=["Automation"]
)


@router.get("/facta")
def try_conection():
    return "Acessado com sucesso no facta"

@router.post("/facta")
async def run_facta_automation():
    result = await extrair_facta()
    return result
