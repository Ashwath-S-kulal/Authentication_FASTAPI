import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { uploadProfilePictureRequest } from '../services/authApi.js'
import {
  clearProfileError,
  setUser,
  updateProfile,
} from '../store/authSlice.js'

const MAX_PROFILE_PICTURE_SIZE = 4 * 1024 * 1024
const PROFILE_PICTURE_TYPES = ['image/jpeg', 'image/png', 'image/webp']

function ProfilePage({
  user,
  onBackToHome,
  onSignOut,
  logoutStatus,
  logoutError,
}) {
  const dispatch = useDispatch()
  const { profileStatus, profileError } = useSelector((state) => state.auth)
  const [isEditing, setIsEditing] = useState(false)
  const [fullName, setFullName] = useState(user.full_name)
  const [email, setEmail] = useState(user.email)
  const [fieldErrors, setFieldErrors] = useState({})
  const [successMessage, setSuccessMessage] = useState('')
  const [pictureError, setPictureError] = useState('')
  const [isUploadingPicture, setIsUploadingPicture] = useState(false)
  const isSaving = profileStatus === 'loading'
  const initials = user.full_name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

  const handlePictureChange = async (event) => {
    const file = event.currentTarget.files?.[0]
    event.currentTarget.value = ''

    if (!file) {
      return
    }
    if (!PROFILE_PICTURE_TYPES.includes(file.type)) {
      setPictureError('Choose a JPEG, PNG, or WebP image.')
      return
    }
    if (file.size > MAX_PROFILE_PICTURE_SIZE) {
      setPictureError('The image must be 4 MB or smaller.')
      return
    }

    setPictureError('')
    setSuccessMessage('')
    setIsUploadingPicture(true)
    try {
      const updatedUser = await uploadProfilePictureRequest(file)
      dispatch(setUser(updatedUser))
      setSuccessMessage('Your profile picture was updated.')
    } catch (error) {
      setPictureError(
        error instanceof Error
          ? error.message
          : 'The profile picture could not be uploaded.',
      )
    } finally {
      setIsUploadingPicture(false)
    }
  }

  const validate = () => {
    const nextErrors = {}
    const trimmedName = fullName.trim()
    const trimmedEmail = email.trim()

    if (trimmedName.length < 2) {
      nextErrors.fullName = 'Name must be at least 2 characters.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    return nextErrors
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validate()
    setFieldErrors(nextErrors)
    setSuccessMessage('')

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    const action = await dispatch(
      updateProfile({
        full_name: fullName.trim(),
        email: email.trim(),
      }),
    )
    if (updateProfile.fulfilled.match(action)) {
      setIsEditing(false)
      setSuccessMessage('Your profile was updated.')
    }
  }

  const clearFieldError = (field) => {
    if (fieldErrors[field]) {
      setFieldErrors((previous) => ({ ...previous, [field]: undefined }))
    }
    if (profileError) {
      dispatch(clearProfileError())
    }
    setSuccessMessage('')
  }

  const startEditing = () => {
    setFullName(user.full_name)
    setEmail(user.email)
    setFieldErrors({})
    setSuccessMessage('')
    dispatch(clearProfileError())
    setIsEditing(true)
  }

  const cancelEditing = () => {
    setFullName(user.full_name)
    setEmail(user.email)
    setFieldErrors({})
    dispatch(clearProfileError())
    setIsEditing(false)
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 sm:px-8">
          <button
            type="button"
            onClick={onBackToHome}
            className="text-lg font-bold tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            Secure<span className="text-indigo-600">Auth</span>
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBackToHome}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              Home
            </button>
            <button
              type="button"
              onClick={onSignOut}
              disabled={logoutStatus === 'loading'}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:cursor-wait disabled:opacity-60"
            >
              {logoutStatus === 'loading' ? 'Signing out...' : 'Sign out'}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="mb-8">
          <p className="text-sm font-semibold text-indigo-600">Your account</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
            Profile
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            View and update your account details.
          </p>
        </div>

        <div className="space-y-3">
          {logoutError && (
            <p
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
            >
              {logoutError}
            </p>
          )}
          {profileError && (
            <p
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
            >
              {profileError}
            </p>
          )}
          {pictureError && (
            <p
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
            >
              {pictureError}
            </p>
          )}
          {successMessage && (
            <p
              role="status"
              className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
            >
              {successMessage}
            </p>
          )}
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-950">
              Profile picture
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Choose a photo for your account.
            </p>
            <div className="mt-5 flex items-center gap-4">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-indigo-50 text-xl font-semibold text-indigo-700">
                {user.profile_picture_url ? (
                  <img
                    src={user.profile_picture_url}
                    alt={`${user.full_name} profile`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  initials
                )}
              </div>
              <div>
                <label
                  className={`inline-flex items-center rounded-lg px-3.5 py-2 text-sm font-semibold text-white focus-within:outline-none focus-within:ring-2 focus-within:ring-indigo-500 focus-within:ring-offset-2 ${
                    isUploadingPicture
                      ? 'cursor-wait bg-indigo-400'
                      : 'cursor-pointer bg-indigo-600 hover:bg-indigo-700'
                  }`}
                >
                  {isUploadingPicture
                    ? 'Uploading...'
                    : user.profile_picture_url
                      ? 'Change photo'
                      : 'Upload photo'}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handlePictureChange}
                    disabled={isUploadingPicture}
                    className="sr-only"
                  />
                </label>
                <p className="mt-2 text-xs text-slate-500">
                  JPG, PNG, or WebP. Maximum 4 MB.
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
              <div>
                <h2 className="text-lg font-semibold text-slate-950">
                  Personal details
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {isEditing
                    ? 'Update your name or email address.'
                    : 'Your current name and email address.'}
                </p>
              </div>
              {!isEditing && (
                <button
                  type="button"
                  onClick={startEditing}
                  className="rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  Edit details
                </button>
              )}
            </div>

            {isEditing ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-5 pt-6">
                <div className="space-y-1.5">
                  <label
                    htmlFor="profile-name"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Full name
                  </label>
                  <input
                    id="profile-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    maxLength={100}
                    value={fullName}
                    onChange={(event) => {
                      setFullName(event.target.value)
                      clearFieldError('fullName')
                    }}
                    aria-invalid={Boolean(fieldErrors.fullName)}
                    aria-describedby={
                      fieldErrors.fullName ? 'profile-name-error' : undefined
                    }
                    className="block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                  {fieldErrors.fullName && (
                    <p
                      id="profile-name-error"
                      className="text-xs font-medium text-red-600"
                    >
                      {fieldErrors.fullName}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="profile-email"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Email address
                  </label>
                  <input
                    id="profile-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value)
                      clearFieldError('email')
                    }}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={
                      fieldErrors.email ? 'profile-email-error' : undefined
                    }
                    className="block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                  {fieldErrors.email && (
                    <p
                      id="profile-email-error"
                      className="text-xs font-medium text-red-600"
                    >
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-60"
                  >
                    {isSaving ? 'Saving...' : 'Save changes'}
                  </button>
                  <button
                    type="button"
                    onClick={cancelEditing}
                    disabled={isSaving}
                    className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:cursor-wait disabled:opacity-60"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <dl className="divide-y divide-slate-100">
                <div className="py-5">
                  <dt className="text-xs font-medium text-slate-500">
                    Full name
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-slate-900">
                    {user.full_name}
                  </dd>
                </div>
                <div className="py-5">
                  <dt className="text-xs font-medium text-slate-500">
                    Email address
                  </dt>
                  <dd className="mt-1.5 break-all text-sm font-medium text-slate-900">
                    {user.email}
                  </dd>
                </div>
              </dl>
            )}
          </section>
        </div>
      </main>
    </div>
  )
}

export default ProfilePage
