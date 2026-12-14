from sqlalchemy import Column, Integer, String, Text, Float, ForeignKey

from .database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(100), unique=True, nullable=False)
    email = Column(String(255), unique=True, nullable=False)
    password = Column(String(255), nullable=False)


class Game(Base):
    __tablename__ = "games"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(200), nullable=False)
    description = Column(Text)
    genre = Column(String(100))
    platform = Column(String(100))
    image_url = Column(String(500))
    game_url = Column(String(500))
    android_url = Column(String(500))
    ios_url = Column(String(500))
    rating = Column(Float, default=0)


class UserGame(Base):
    __tablename__ = "user_games"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False
    )

    game_id = Column(
        Integer,
        ForeignKey("games.id"),
        nullable=False
    )


class Score(Base):
    __tablename__ = "scores"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False
    )

    game_id = Column(
        Integer,
        ForeignKey("games.id"),
        nullable=False
    )

    score = Column(Integer, nullable=False, default=0)