import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  clearLoginError,
  clearSignupEmail,
  loginUser,
  logoutUser,
} from '../store/authSlice.js'

function LoginPage({
  onSwitchToSignup,
  initialEmail = '',
  sessionError = null,
  signupMessage = '',
}) {
  const dispatch = useDispatch()
  const { user, loginStatus, loginError } = useSelector((state) => state.auth)
  const [email, setEmail] = useState(initialEmail)
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [statusMessage, setStatusMessage] = useState(
    signupMessage
      ? { type: 'success', text: signupMessage }
      : sessionError
        ? { type: 'error', text: sessionError }
        : null,
  )
  const isSubmitting = loginStatus === 'loading'

  const validate = () => {
    const nextErrors = {}
    const trimmedEmail = email.trim()

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    if (!password) {
      nextErrors.password = 'Please enter your password.'
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.'
    }

    return nextErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setStatusMessage(null)
    dispatch(clearLoginError())

    const validationErrors = validate()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    dispatch(loginUser({ email: email.trim(), password }))
  }

  const handleSignOut = () => {
    dispatch(logoutUser())
    setPassword('')
    setErrors({})
    setStatusMessage(null)
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      {/* Left branding panel (desktop) */}
      <div className="relative hidden lg:flex lg:w-[46%] flex-col justify-between overflow-hidden bg-slate-950 p-12 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -left-24 h-96 w-96 rounded-full bg-indigo-500/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 h-[28rem] w-[28rem] translate-x-1/4 translate-y-1/4 rounded-full bg-sky-500/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:24px_24px]"
        />

        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500 shadow-lg shadow-indigo-500/30">
            <svg
              className="h-5 w-5 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <span className="text-lg font-semibold tracking-tight">
            Workspace
          </span>
        </div>

        <div className="relative z-10 max-w-md space-y-5">
          <h1 className="text-4xl font-semibold tracking-tight leading-tight text-white">
            Focus on the work that moves things forward.
          </h1>
          <p className="text-base leading-relaxed text-slate-300">
            Sign in to access your projects, track updates, and stay in sync
            from one clean dashboard.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-3 text-sm text-slate-400">
          <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
          <span>Passwords are protected with secure, one-way hashing</span>
        </div>
      </div>

      {/* Right form panel */}
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-12 sm:px-10">
        <div className="w-full max-w-md">
          {/* Mobile brand header */}
          <div className="mb-8 flex items-center justify-center gap-2.5 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 shadow-sm">
              <svg
                className="h-5 w-5 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <span className="text-lg font-semibold tracking-tight text-slate-900">
              Workspace
            </span>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-8 shadow-sm shadow-slate-200/60 sm:p-10">
            {user ? (
              <div className="space-y-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <svg
                    className="h-6 w-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </div>
                <div className="space-y-1.5">
                  <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
                    You&apos;re signed in
                  </h2>
                  <p className="text-sm text-slate-600">
                    You are signed in as{' '}
                    <span className="font-medium text-slate-900">
                      {user.email}
                    </span>
                    .
                  </p>
                </div>
                <p className="rounded-lg bg-slate-50 px-4 py-3 text-xs text-slate-500">
                  Your credentials were verified successfully.
                </p>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                >
                  Back to sign in
                </button>
              </div>
            ) : (
              <>
                <div className="mb-8 space-y-1.5">
                  <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
                    Welcome back
                  </h2>
                  <p className="text-sm text-slate-500">
                    Enter your credentials to access your account.
                  </p>
                </div>

                {(loginError || statusMessage) && (
                  <div
                    role={
                      loginError || statusMessage?.type === 'error'
                        ? 'alert'
                        : 'status'
                    }
                    className={`mb-6 rounded-lg border px-4 py-3 text-sm ${
                      loginError || statusMessage?.type === 'error'
                        ? 'border-red-200 bg-red-50 text-red-800'
                        : statusMessage?.type === 'success'
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                          : 'border-indigo-200 bg-indigo-50 text-indigo-800'
                    }`}
                  >
                    {loginError || statusMessage?.text}
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-slate-700"
                    >
                      Email address
                    </label>
                    <div className="relative">
                      <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                        <svg
                          className="h-4.5 w-4.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <rect width="20" height="16" x="2" y="4" rx="2" />
                          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                        </svg>
                      </span>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value)
                          dispatch(clearLoginError())
                          if (errors.email) {
                            setErrors((prev) => ({ ...prev, email: undefined }))
                          }
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'email-error' : undefined
                        }
                        className={`block w-full rounded-lg border bg-white py-2.5 pr-3.5 pl-10 text-sm text-slate-900 placeholder:text-slate-400 transition focus:outline-none focus:ring-2 ${
                          errors.email
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                            : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/20'
                        }`}
                      />
                    </div>
                    {errors.email && (
                      <p
                        id="email-error"
                        className="text-xs font-medium text-red-600"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Password field */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="password"
                        className="block text-sm font-medium text-slate-700"
                      >
                        Password
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setStatusMessage({
                            type: 'info',
                            text: 'Password reset flow can be connected once your backend is ready.',
                          })
                        }
                        className="cursor-pointer text-xs font-medium text-indigo-600 transition hover:text-indigo-500 focus:outline-none focus-visible:underline"
                      >
                        Forgot password?
                      </button>
                    </div>
                    <div className="relative">
                      <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                        <svg
                          className="h-4.5 w-4.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <rect
                            width="18"
                            height="11"
                            x="3"
                            y="11"
                            rx="2"
                            ry="2"
                          />
                          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                      </span>
                      <input
                        id="password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="current-password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value)
                          dispatch(clearLoginError())
                          if (errors.password) {
                            setErrors((prev) => ({
                              ...prev,
                              password: undefined,
                            }))
                          }
                        }}
                        aria-invalid={Boolean(errors.password)}
                        aria-describedby={
                          errors.password ? 'password-error' : undefined
                        }
                        className={`block w-full rounded-lg border bg-white py-2.5 pr-11 pl-10 text-sm text-slate-900 placeholder:text-slate-400 transition focus:outline-none focus:ring-2 ${
                          errors.password
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                            : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/20'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={
                          showPassword ? 'Hide password' : 'Show password'
                        }
                        className="absolute inset-y-0 right-0 flex cursor-pointer items-center pr-3 text-slate-400 transition hover:text-slate-600 focus:outline-none focus-visible:text-indigo-600"
                      >
                        {showPassword ? (
                          <svg
                            className="h-4.5 w-4.5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                            <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                            <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                            <line x1="2" x2="22" y1="2" y2="22" />
                          </svg>
                        ) : (
                          <svg
                            className="h-4.5 w-4.5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                        )}
                      </button>
                    </div>
                    {errors.password && (
                      <p
                        id="password-error"
                        className="text-xs font-medium text-red-600"
                      >
                        {errors.password}
                      </p>
                    )}
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {isSubmitting && (
                      <svg
                        className="h-4 w-4 animate-spin text-white"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                        />
                      </svg>
                    )}
                    {isSubmitting ? 'Signing in...' : 'Sign in'}
                  </button>
                </form>

                <p className="mt-7 text-center text-sm text-slate-500">
                  Don&apos;t have an account?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      if (onSwitchToSignup) {
                        dispatch(clearSignupEmail())
                        onSwitchToSignup()
                        return
                      }
                      setStatusMessage({
                        type: 'info',
                        text: 'Account registration can be linked here once you add a sign-up page.',
                      })
                    }}
                    className="cursor-pointer font-semibold text-indigo-600 transition hover:text-indigo-500 focus:outline-none focus-visible:underline"
                  >
                    Create one
                  </button>
                </p>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default LoginPage
