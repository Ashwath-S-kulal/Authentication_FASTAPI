import { Link } from 'react-router-dom'

function HomePage({
  user,
  onOpenProfile,
  onSignIn,
  onSignUp,
  onSignOut,
  logoutStatus,
  logoutError,
}) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="text-lg font-semibold tracking-tight">Workspace</span>
          <div className="flex items-center gap-3">
            {user ? (
              <>
                <button
                  type="button"
                  onClick={onOpenProfile}
                  className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  Profile
                </button>
                <button
                  type="button"
                  onClick={onSignOut}
                  disabled={logoutStatus === 'loading'}
                  className="cursor-pointer rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:cursor-wait disabled:opacity-60"
                >
                  {logoutStatus === 'loading' ? 'Signing out...' : 'Sign out'}
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={onSignIn}
                  className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  Sign in
                </button>
                <button
                  type="button"
                  onClick={onSignUp}
                  className="cursor-pointer rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  Create account
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
        {user && logoutError && (
          <p
            role="alert"
            className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            {logoutError}
          </p>
        )}
        <section className="max-w-3xl py-8 sm:py-14">
          <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
            Workspace
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            {user ? `Welcome, ${user.full_name}` : 'Your work, all in one place.'}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
            {user
              ? `You are signed in as ${user.email}. Your account is ready to use.`
              : 'Organize projects, collaborate with your team, and keep everything moving forward.'}
          </p>
          {user ? (
            <button
              type="button"
              onClick={onOpenProfile}
              className="mt-8 cursor-pointer rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
            >
              View profile
            </button>
          ) : (
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onSignUp}
                className="cursor-pointer rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
              >
                Get started
              </button>
              <Link
                to="/login"
                className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
              >
                Sign in
              </Link>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default HomePage
