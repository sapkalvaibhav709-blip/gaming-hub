from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from ..database import get_db
from ..models import Score, User

router = APIRouter(
    prefix="/api/leaderboard",
    tags=["Leaderboard"]
)


@router.get("/")
def get_leaderboard(
    db: Session = Depends(get_db)
):

    results = (
        db.query(
            User.id,
            User.username,
            func.sum(Score.score).label("total_score")
        )
        .join(Score, User.id == Score.user_id)
        .group_by(User.id, User.username)
        .order_by(func.sum(Score.score).desc())
        .all()
    )

    leaderboard = []

    for rank, player in enumerate(results, start=1):
        leaderboard.append({
            "rank": rank,
            "user_id": player.id,
            "username": player.username,
            "score": player.total_score
        })

    return leaderboard