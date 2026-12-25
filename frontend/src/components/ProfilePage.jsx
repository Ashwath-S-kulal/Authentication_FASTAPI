import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { clearProfileError, updateProfile } from '../store/authSlice.js'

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
  const isSaving = profileStatus === 'loading'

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
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <button
            type="button"
            onClick={onBackToHome}
            className="cursor-pointer text-lg font-semibold tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            Workspace
          </button>
          <button
            type="button"
            onClick={onSignOut}
            disabled={logoutStatus === 'loading'}
            className="cursor-pointer rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:cursor-wait disabled:opacity-60"
          >
            {logoutStatus === 'loading' ? 'Signing out...' : 'Sign out'}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
        <button
          type="button"
          onClick={onBackToHome}
          className="cursor-pointer text-sm font-medium text-indigo-600 transition hover:text-indigo-500 focus:outline-none focus-visible:underline"
        >
          Back to home
        </button>
        <h1 className="mt-5 text-3xl font-semibold tracking-tight">
          Your profile
        </h1>
        <p className="mt-2 text-slate-600">
          Your account information.
        </p>
        {logoutError && (
          <p
            role="alert"
            className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            {logoutError}
          </p>
        )}
        {profileError && (
          <p
            role="alert"
            className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            {profileError}
          </p>
        )}
        {successMessage && (
          <p
            role="status"
            className="mt-6 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
          >
            {successMessage}
          </p>
        )}

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-4 border-b border-slate-100 pb-6">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-100 text-xl font-semibold text-indigo-700">
              {user.full_name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-lg font-semibold">{user.full_name}</h2>
              <p className="text-sm text-slate-500">{user.email}</p>
            </div>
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
                  className="block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
                {fieldErrors.fullName && (
                  <p className="text-xs font-medium text-red-600">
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
                  className="block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
                {fieldErrors.email && (
                  <p className="text-xs font-medium text-red-600">
                    {fieldErrors.email}
                  </p>
                )}
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="cursor-pointer rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-60"
                >
                  {isSaving ? 'Saving...' : 'Save changes'}
                </button>
                <button
                  type="button"
                  onClick={cancelEditing}
                  disabled={isSaving}
                  className="cursor-pointer rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:cursor-wait disabled:opacity-60"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <>
              <dl className="grid gap-5 pt-6 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                    Full name
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-slate-900">
                    {user.full_name}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                    Email address
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-slate-900">
                    {user.email}
                  </dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={startEditing}
                className="mt-6 cursor-pointer rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
              >
                Edit profile
              </button>
            </>
          )}
        </section>
      </main>
    </div>
  )
}

export default ProfilePage
