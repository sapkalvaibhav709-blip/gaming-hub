from fastapi import APIRouter, Request, Depends, Form
from fastapi.responses import RedirectResponse
from fastapi.templating import Jinja2Templates
from sqlalchemy.orm import Session

from ..database import get_db
from .. import models


router = APIRouter(
    prefix="/admin",
    tags=["Admin"]
)

templates = Jinja2Templates(
    directory="app/admin/templates"
)


@router.get("/")
def admin_dashboard(
    request: Request,
    db: Session = Depends(get_db)
):
    total_games = db.query(models.Game).count()
    total_players = db.query(models.User).count()

    try:
        total_scores = db.query(models.Score).count()
    except Exception:
        total_scores = 0

    return templates.TemplateResponse(
        request=request,
        name="dashboard.html",
        context={
            "total_games": total_games,
            "total_players": total_players,
            "total_scores": total_scores
        }
    )


@router.get("/games")
def admin_games(
    request: Request,
    db: Session = Depends(get_db)
):
    games = db.query(models.Game).all()

    return templates.TemplateResponse(
        request=request,
        name="games.html",
        context={
            "games": games
        }
    )


@router.get("/players")
def admin_players(
    request: Request,
    db: Session = Depends(get_db)
):
    players = db.query(models.User).all()

    return templates.TemplateResponse(
        request=request,
        name="players.html",
        context={
            "players": players
        }
    )


@router.get("/scores")
def admin_scores(
    request: Request,
    db: Session = Depends(get_db)
):
    try:
        scores = (
            db.query(
                models.Score,
                models.User.username,
                models.Game.title
            )
            .join(
                models.User,
                models.Score.user_id == models.User.id
            )
            .join(
                models.Game,
                models.Score.game_id == models.Game.id
            )
            .order_by(models.Score.score.desc())
            .all()
        )
    except Exception:
        scores = []

    return templates.TemplateResponse(
        request=request,
        name="scores.html",
        context={
            "scores": scores
        }
    )


@router.get("/leaderboard")
def admin_leaderboard(
    request: Request,
    db: Session = Depends(get_db)
):
    try:
        leaderboard = (
            db.query(
                models.User.username,
                models.Score.score,
                models.Game.title
            )
            .join(
                models.Score,
                models.User.id == models.Score.user_id
            )
            .join(
                models.Game,
                models.Score.game_id == models.Game.id
            )
            .order_by(models.Score.score.desc())
            .all()
        )
    except Exception:
        leaderboard = []

    return templates.TemplateResponse(
        request=request,
        name="leaderboard.html",
        context={
            "leaderboard": leaderboard
        }
    )


@router.post("/games/edit/{game_id}")
def admin_edit_game(
    game_id: int,
    title: str = Form(...),
    description: str = Form(""),
    genre: str = Form(""),
    platform: str = Form(""),
    image_url: str = Form(""),
    game_url: str = Form(""),
    android_url: str = Form(""),
    ios_url: str = Form(""),
    rating: float = Form(0),
    db: Session = Depends(get_db)
):
    game = db.query(models.Game).filter(models.Game.id == game_id).first()
    if game:
        game.title = title
        game.genre = genre or None
        game.platform = platform or None
        game.image_url = image_url or None
        game.game_url = game_url or None
        game.android_url = android_url or None
        game.ios_url = ios_url or None
        game.rating = rating
        db.commit()
    return RedirectResponse(url="/admin/games", status_code=303)


@router.post("/games/add")
def admin_add_game(
    request: Request,
    title: str = Form(...),
    description: str = Form(""),
    genre: str = Form(""),
    platform: str = Form(""),
    image_url: str = Form(""),
    game_url: str = Form(""),
    android_url: str = Form(""),
    ios_url: str = Form(""),
    rating: float = Form(0),
    db: Session = Depends(get_db)
):
    game = models.Game(
        title=title,
        description=description or None,
        genre=genre or None,
        platform=platform or None,
        image_url=image_url or None,
        game_url=game_url or None,
        android_url=android_url or None,
        ios_url=ios_url or None,
        rating=rating
    )
    db.add(game)
    db.commit()

    return RedirectResponse(url="/admin/games", status_code=303)


@router.post("/games/delete/{game_id}")
def admin_delete_game(
    game_id: int,
    db: Session = Depends(get_db)
):
    game = db.query(models.Game).filter(
        models.Game.id == game_id
    ).first()

    if game:
        db.delete(game)
        db.commit()

    return RedirectResponse(url="/admin/games", status_code=303)
