from pwdlib import PasswordHash
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.models.user import User
from app.repositories.user_repository import (
    create_user,
    get_user_by_email,
    get_user_by_id,
    update_profile_picture as save_profile_picture,
    update_user as save_user,
)

password_hash = PasswordHash.recommended()


class EmailAlreadyRegisteredError(Exception):
    pass


class InvalidCredentialsError(Exception):
    pass


def register_user(
    db: Session,
    full_name: str,
    email: str,
    password: str,
) -> User:
    if get_user_by_email(db, email):
        raise EmailAlreadyRegisteredError

    try:
        return create_user(
            db,
            full_name=full_name,
            email=email,
            hashed_password=password_hash.hash(password),
        )
    except IntegrityError:
        db.rollback()
        if get_user_by_email(db, email):
            raise EmailAlreadyRegisteredError from None
        raise


def authenticate_user(db: Session, email: str, password: str) -> User:
    user = get_user_by_email(db, email)
    if user is None or not password_hash.verify(password, user.hashed_password):
        raise InvalidCredentialsError
    return user


def get_session_user(db: Session, user_id: int) -> User | None:
    return get_user_by_id(db, user_id)


def update_user_profile(
    db: Session,
    user: User,
    full_name: str,
    email: str,
) -> User:
    existing_user = get_user_by_email(db, email)
    if existing_user and existing_user.id != user.id:
        raise EmailAlreadyRegisteredError

    user_id = user.id
    try:
        return save_user(db, user, full_name, email)
    except IntegrityError:
        db.rollback()
        existing_user = get_user_by_email(db, email)
        if existing_user and existing_user.id != user_id:
            raise EmailAlreadyRegisteredError from None
        raise


def update_profile_picture(
    db: Session,
    user: User,
    profile_picture_url: str,
) -> User:
    return save_profile_picture(db, user, profile_picture_url)
