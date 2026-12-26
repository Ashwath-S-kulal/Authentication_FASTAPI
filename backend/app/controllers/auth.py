from fastapi import (
    APIRouter,
    Depends,
    File,
    HTTPException,
    Request,
    Response,
    UploadFile,
    status,
)
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.schemas.user import (
    UserLogin,
    UserProfileUpdate,
    UserResponse,
    UserSignup,
)
from app.services.auth_service import (
    EmailAlreadyRegisteredError,
    InvalidCredentialsError,
    authenticate_user,
    get_session_user,
    register_user,
    update_profile_picture,
    update_user_profile,
)
from app.services.cloudinary_service import (
    PROFILE_PICTURE_MAX_BYTES,
    CloudinaryNotConfiguredError,
    CloudinaryUploadError,
    upload_profile_picture,
)

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post(
    "/signup",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED,
)
def signup(payload: UserSignup, db: Session = Depends(get_db)) -> User:
    try:
        return register_user(
            db,
            full_name=payload.full_name,
            email=payload.email,
            password=payload.password,
        )
    except EmailAlreadyRegisteredError:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email already exists.",
        ) from None


@router.post("/login", response_model=UserResponse)
def login(
    payload: UserLogin,
    request: Request,
    db: Session = Depends(get_db),
) -> User:
    try:
        user = authenticate_user(db, payload.email, payload.password)
    except InvalidCredentialsError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password.",
        ) from None

    request.session.clear()
    request.session["user_id"] = user.id
    return user


def get_authenticated_user(
    request: Request,
    db: Session = Depends(get_db),
) -> User:
    user_id = request.session.get("user_id")
    if not isinstance(user_id, int) or isinstance(user_id, bool):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not signed in.",
        )

    user = get_session_user(db, user_id)
    if user is None:
        request.session.clear()
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not signed in.",
        )
    return user


@router.post("/me/profile-picture", response_model=UserResponse)
def upload_current_user_profile_picture(
    file: UploadFile = File(...),
    user: User = Depends(get_authenticated_user),
    db: Session = Depends(get_db),
) -> User:
    allowed_content_types = {"image/jpeg", "image/png", "image/webp"}
    if file.content_type not in allowed_content_types:
        raise HTTPException(
            status_code=status.HTTP_415_UNSUPPORTED_MEDIA_TYPE,
            detail="Choose a JPEG, PNG, or WebP image.",
        )

    image_data = file.file.read(PROFILE_PICTURE_MAX_BYTES + 1)
    if not image_data:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="The selected image is empty.",
        )
    if len(image_data) > PROFILE_PICTURE_MAX_BYTES:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail="Profile pictures must be 4 MB or smaller.",
        )

    try:
        profile_picture_url = upload_profile_picture(image_data, user.id)
    except CloudinaryNotConfiguredError as error:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=str(error),
        ) from error
    except CloudinaryUploadError as error:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail=str(error),
        ) from error

    return update_profile_picture(db, user, profile_picture_url)


@router.get("/me", response_model=UserResponse)
def current_user(user: User = Depends(get_authenticated_user)) -> User:
    return user



@router.patch("/me", response_model=UserResponse)
def update_current_user(
    payload: UserProfileUpdate,
    user: User = Depends(get_authenticated_user),
    db: Session = Depends(get_db),
) -> User:
    try:
        return update_user_profile(
            db,
            user,
            full_name=payload.full_name,
            email=payload.email,
        )
    except EmailAlreadyRegisteredError:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email already exists.",
        ) from None


@router.post(
    "/logout",
    status_code=status.HTTP_204_NO_CONTENT,
    response_class=Response,
)
def logout(request: Request) -> Response:
    request.session.clear()
    return Response(status_code=status.HTTP_204_NO_CONTENT)
