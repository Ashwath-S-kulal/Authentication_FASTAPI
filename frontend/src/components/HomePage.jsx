import { Fragment } from 'react'

const authSteps = [
  {
    title: 'Create account',
    route: 'POST /auth/signup',
    description: 'Validate details and save a hashed password.',
  },
  {
    title: 'Sign in',
    route: 'POST /auth/login',
    description: 'Check credentials and start a secure session.',
  },
  {
    title: 'Restore session',
    route: 'GET /auth/me',
    description: 'Use the session cookie to restore the user after refresh.',
  },
  {
    title: 'Manage account',
    route: 'PATCH /auth/me · POST /auth/logout',
    description: 'Edit profile details or sign out.',
  },
]

const stack = [
  ['Frontend', 'React · Vite · Redux Toolkit · React Router'],
  ['Backend', 'Python · FastAPI · Pydantic'],
  [
    'Data & security',
    'MySQL · Cloudinary · Argon2 · Starlette sessions',
  ],
  ['Deployment', 'Vercel · /api rewrite'],
]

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
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="#home" className="text-lg font-bold tracking-tight">
            Secure<span className="text-indigo-600">Auth</span>
          </a>
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-6 text-sm font-medium text-slate-600 sm:flex"
          >
            <a className="hover:text-indigo-600" href="#flow">
              Flow
            </a>
            <a className="hover:text-indigo-600" href="#session-security">
              Sessions & JWT
            </a>
            <a className="hover:text-indigo-600" href="#stack">
              Tech stack
            </a>
          </nav>
          <div className="flex items-center gap-2">
            {user ? (
              <>
                <button
                  type="button"
                  onClick={onOpenProfile}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  Profile
                </button>
                <button
                  type="button"
                  onClick={onSignOut}
                  disabled={logoutStatus === 'loading'}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:opacity-60"
                >
                  {logoutStatus === 'loading' ? 'Signing out...' : 'Sign out'}
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={onSignIn}
                  className="hidden rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 sm:inline-flex"
                >
                  Sign in
                </button>
                <button
                  type="button"
                  onClick={onSignUp}
                  className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                >
                  Create account
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main>
        <section
          id="home"
          className="border-b border-slate-200 bg-gradient-to-br from-white to-indigo-50"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold text-indigo-600">
                Authentication project
              </p>
              <h1 className="mt-4 max-w-xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                Simple, secure account access.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
                Sign up, sign in, and manage your profile with a React frontend
                and FastAPI backend.
              </p>
              {user && (
                <p className="mt-4 text-sm text-slate-600">
                  Signed in as{' '}
                  <span className="font-semibold text-slate-900">
                    {user.email}
                  </span>
                </p>
              )}
              <div className="mt-7 flex flex-wrap gap-3">
                {user ? (
                  <button
                    type="button"
                    onClick={onOpenProfile}
                    className="rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                  >
                    View profile
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={onSignUp}
                      className="rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                    >
                      Get started
                    </button>
                    <button
                      type="button"
                      onClick={onSignIn}
                      className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                    >
                      Sign in
                    </button>
                  </>
                )}
              </div>
              <p className="mt-5 text-xs text-slate-500">
                Passwords are hashed. Sessions use secure cookies.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <p className="text-sm font-semibold text-slate-900">
                Project overview
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Three parts work together
              </p>
              <div className="mt-6 space-y-3">
                {[
                  ['01', 'Frontend', 'React forms and Redux state'],
                  ['02', 'Backend API', 'FastAPI auth and profile routes'],
                  ['03', 'Database', 'Stores account details'],
                ].map(([number, title, description], index) => (
                  <Fragment key={number}>
                    <div className="flex items-center gap-4 rounded-lg border border-slate-200 p-4">
                      <span className="font-mono text-sm font-semibold text-indigo-600">
                        {number}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {title}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {description}
                        </p>
                      </div>
                    </div>
                    {index < 2 && (
                      <div className="pl-6 text-sm leading-none text-slate-400">
                        ↓
                      </div>
                    )}
                  </Fragment>
                ))}
              </div>
            </div>
          </div>
        </section>

        {user && logoutError && (
          <div className="mx-auto max-w-6xl px-5 pt-6 sm:px-8">
            <p
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
            >
              {logoutError}
            </p>
          </div>
        )}

        <section
          id="flow"
          className="mx-auto max-w-6xl scroll-mt-8 px-5 py-14 sm:px-8 sm:py-16"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-indigo-600">Auth flow</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
              How an account works
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Follow the steps from signup to profile management.
            </p>
          </div>
          <ol className="mt-8 flex flex-col gap-3 md:flex-row md:items-stretch">
            {authSteps.map((step, index) => (
              <Fragment key={step.title}>
                <li className="flex-1 rounded-xl border border-slate-200 bg-white p-5">
                  <p className="font-mono text-xs font-semibold text-indigo-600">
                    STEP 0{index + 1}
                  </p>
                  <h3 className="mt-3 text-base font-semibold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 min-h-10 text-sm leading-5 text-slate-600">
                    {step.description}
                  </p>
                  <p className="mt-4 border-t border-slate-100 pt-3 font-mono text-[11px] text-slate-500">
                    {step.route}
                  </p>
                </li>
                {index < authSteps.length - 1 && (
                  <li
                    aria-hidden="true"
                    className="flex items-center justify-center text-slate-400"
                  >
                    <span className="md:hidden">↓</span>
                    <span className="hidden md:inline">→</span>
                  </li>
                )}
              </Fragment>
            ))}
          </ol>
        </section>

        <section
          id="session-security"
          className="border-t border-slate-200 bg-white"
        >
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-indigo-600">
                Sessions and tokens
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
                How login stays active
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                This project uses a signed session cookie. It does not create
                or store JWTs.
              </p>
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              <article className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-slate-950">
                    Used here: session cookie
                  </h3>
                  <span className="rounded-full bg-indigo-100 px-2.5 py-1 text-[11px] font-semibold text-indigo-700">
                    Current method
                  </span>
                </div>
                <ol className="mt-5 space-y-4">
                  {[
                    'The API checks the email and password.',
                    'It puts the user ID in the session and signs the session data with SESSION_SECRET_KEY.',
                    'The browser stores the sspro_session cookie and sends it with API requests.',
                    'GET /auth/me reads the session and returns the user. Logout clears the session.',
                  ].map((step, index) => (
                    <li key={step} className="flex gap-3 text-sm leading-6 text-slate-700">
                      <span className="font-mono text-xs font-semibold text-indigo-600">
                        0{index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-5 border-t border-indigo-100 pt-4 text-xs leading-5 text-slate-600">
                  The cookie is HttpOnly, so frontend JavaScript cannot read it.
                  It contains signed session data, not the password. In HTTPS
                  deployment it is Secure and uses SameSite=None.
                </p>
              </article>

              <article className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-slate-950">
                    JWT: another approach
                  </h3>
                  <span className="rounded-full bg-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                    Not used here
                  </span>
                </div>
                <ol className="mt-5 space-y-4">
                  {[
                    'The API verifies the user’s login details.',
                    'It creates claims such as the user ID and expiry time, then signs them with a secret key.',
                    'The token is sent to the client. A safer browser option is an HttpOnly, Secure cookie.',
                    'On later requests, the API checks the signature and expiry before accepting the token.',
                  ].map((step, index) => (
                    <li key={step} className="flex gap-3 text-sm leading-6 text-slate-700">
                      <span className="font-mono text-xs font-semibold text-slate-500">
                        0{index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-5 border-t border-slate-200 pt-4 text-xs leading-5 text-slate-600">
                  JWT payloads are signed, not encrypted. Do not put passwords
                  or other secrets in them. This app currently uses the session
                  cookie flow on the left.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="stack" className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
            <h2 className="text-lg font-semibold text-slate-950">Tech stack</h2>
            <p className="mt-1 text-sm text-slate-600">
              The main tools used in this project.
            </p>
            <dl className="mt-6 grid gap-3 sm:grid-cols-2">
              {stack.map(([category, technologies]) => (
                <div
                  key={category}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-4"
                >
                  <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {category}
                  </dt>
                  <dd className="mt-2 text-sm font-medium text-slate-800">
                    {technologies}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-slate-500 sm:flex-row sm:justify-between sm:px-8">
          <span>SecureAuth</span>
          <span>React frontend · FastAPI backend</span>
        </div>
      </footer>
    </div>
  )
}

export default HomePage
