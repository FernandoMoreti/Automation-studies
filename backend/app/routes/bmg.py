from fastapi import APIRouter

router = APIRouter(
    prefix = "/automation",
    tags=["Automation"]
)

@router.get("/bmg")
async def testaBmg():
    return "Deu certo BMG"