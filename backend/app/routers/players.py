from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import User

router = APIRouter(
    prefix="/api/players",
    tags=["Players"]
)


@router.get("/")
def get_players(
    db: Session = Depends(get_db)
):
    players = db.query(User).all()

    return [
        {
            "id": player.id,
            "username": player.username,
            "email": player.email
        }
        for player in players
    ]