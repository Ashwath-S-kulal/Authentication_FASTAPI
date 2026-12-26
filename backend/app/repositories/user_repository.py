from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.user import User


def get_user_by_email(db: Session, email: str) -> User | None:
    return db.scalar(select(User).where(User.email == email))


def get_user_by_id(db: Session, user_id: int) -> User | None:
    return db.get(User, user_id)


def create_user(
    db: Session,
    full_name: str,
    email: str,
    hashed_password: str,
) -> User:
    user = User(
        full_name=full_name,
        email=email,
        hashed_password=hashed_password,
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


def update_user(
    db: Session,
    user: User,
    full_name: str,
    email: str,
) -> User:
    user.full_name = full_name
    user.email = email
    db.commit()
    db.refresh(user)
    return user


def update_profile_picture(
    db: Session,
    user: User,
    profile_picture_url: str,
) -> User:
    user.profile_picture_url = profile_picture_url
    db.commit()
    db.refresh(user)
    return user
