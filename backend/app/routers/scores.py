from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from ..database import get_db
from .. import models
from ..schemas import ScoreCreate, ScoreResponse

router = APIRouter(
    prefix="/api/scores",
    tags=["Scores"]
)


@router.post("/", response_model=ScoreResponse)
def create_score(
    data: ScoreCreate,
    db: Session = Depends(get_db)
):
    user = db.query(models.User).filter(
        models.User.id == data.user_id
    ).first()

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    game = db.query(models.Game).filter(
        models.Game.id == data.game_id
    ).first()

    if not game:
        raise HTTPException(
            status_code=404,
            detail="Game not found"
        )

    score = models.Score(
        user_id=data.user_id,
        game_id=data.game_id,
        score=data.score
    )

    db.add(score)
    db.commit()
    db.refresh(score)

    return score


@router.get("/")
def get_scores(db: Session = Depends(get_db)):
    scores = db.query(
        models.Score,
        models.User.username,
        models.Game.title
    ).join(
        models.User,
        models.Score.user_id == models.User.id
    ).join(
        models.Game,
        models.Score.game_id == models.Game.id
    ).order_by(
        models.Score.score.desc()
    ).all()

    return [
        {
            "id": score.id,
            "user_id": score.user_id,
            "username": username,
            "game_id": score.game_id,
            "game": title,
            "score": score.score
        }
        for score, username, title in scores
    ]


@router.get("/leaderboard")
def leaderboard(db: Session = Depends(get_db)):

    results = db.query(
        models.User.username,
        models.Score.score
    ).join(
        models.Score,
        models.User.id == models.Score.user_id
    ).order_by(
        models.Score.score.desc()
    ).all()

    return [
        {
            "rank": index + 1,
            "username": username,
            "score": score
        }
        for index, (username, score) in enumerate(results)
    ]