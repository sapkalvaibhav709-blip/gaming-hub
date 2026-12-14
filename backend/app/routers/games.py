from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import Game
from ..schemas import GameCreate

router = APIRouter(
    prefix="/api/games",
    tags=["Games"]
)


@router.get("/")
def get_games(
    db: Session = Depends(get_db)
):

    return db.query(Game).all()


@router.post("/")
def add_game(
    game: GameCreate,
    db: Session = Depends(get_db)
):

    new_game = Game(
        title=game.title,
        description=game.description,
        genre=game.genre,
        platform=game.platform,
        image_url=game.image_url,
        game_url=game.game_url,
        android_url=game.android_url,
        ios_url=game.ios_url,
        rating=game.rating
    )

    db.add(new_game)
    db.commit()
    db.refresh(new_game)

    return new_game


@router.get("/{game_id}")
def get_game(
    game_id: int,
    db: Session = Depends(get_db)
):

    return db.query(Game).filter(
        Game.id == game_id
    ).first()


@router.delete("/{game_id}")
def delete_game(
    game_id: int,
    db: Session = Depends(get_db)
):
    game = db.query(Game).filter(Game.id == game_id).first()

    if not game:
        raise HTTPException(status_code=404, detail="Game not found")

    db.delete(game)
    db.commit()

    return {"message": "Game deleted"}
