from pydantic import BaseModel, EmailStr


# =========================
# AUTH
# =========================

class RegisterRequest(BaseModel):
    username: str
    email: EmailStr
    password: str


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


# =========================
# GAMES
# =========================

class GameCreate(BaseModel):
    title: str
    description: str | None = None
    genre: str | None = None
    platform: str | None = None
    image_url: str | None = None
    game_url: str | None = None
    android_url: str | None = None
    ios_url: str | None = None
    rating: float = 0


# =========================
# SCORES
# =========================

class ScoreCreate(BaseModel):
    user_id: int
    game_id: int
    score: int


class ScoreResponse(BaseModel):
    id: int
    user_id: int
    game_id: int
    score: int

    class Config:
        from_attributes = True