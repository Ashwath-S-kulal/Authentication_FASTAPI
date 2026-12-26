import logging
import os
from io import BytesIO

import cloudinary
from cloudinary import uploader
from cloudinary.exceptions import Error as CloudinaryError

PROFILE_PICTURE_MAX_BYTES = 4 * 1024 * 1024
logger = logging.getLogger(__name__)


class CloudinaryNotConfiguredError(Exception):
    pass


class CloudinaryUploadError(Exception):
    pass


def upload_profile_picture(image_data: bytes, user_id: int) -> str:
    cloud_name = os.getenv("CLOUD_NAME")
    api_key = os.getenv("API_KEY")
    api_secret = os.getenv("API_SECRET")

    if not cloud_name or not api_key or not api_secret:
        raise CloudinaryNotConfiguredError(
            "Profile picture uploads are not configured on the server."
        )

    cloudinary.config(
        cloud_name=cloud_name,
        api_key=api_key,
        api_secret=api_secret,
        secure=True,
    )

    try:
        result = uploader.upload(
            BytesIO(image_data),
            folder="profile-pictures",
            public_id=f"user-{user_id}",
            overwrite=True,
            invalidate=True,
            resource_type="image",
            allowed_formats=["jpg", "jpeg", "png", "webp"],
            transformation=[{"width": 512, "height": 512, "crop": "fill"}],
        )
    except CloudinaryError as error:
        logger.exception("Cloudinary profile picture upload failed")
        raise CloudinaryUploadError(
            "Cloudinary could not upload this profile picture."
        ) from error

    secure_url = result.get("secure_url")
    if not isinstance(secure_url, str):
        raise CloudinaryUploadError(
            "Cloudinary did not return a profile picture URL."
        )
    return secure_url
