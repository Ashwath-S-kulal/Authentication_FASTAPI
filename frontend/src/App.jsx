import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import HomePage from './components/HomePage.jsx'
import LoginPage from './components/LoginPage.jsx'
import ProfilePage from './components/ProfilePage.jsx'
import SignupPage from './components/SignupPage.jsx'
import {
  clearSignupEmail,
  logoutUser,
  restoreSession,
} from './store/authSlice.js'

function App() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const {
    signupEmail,
    user,
    sessionStatus,
    sessionError,
    logoutStatus,
    logoutError,
  } = useSelector((state) => state.auth)

  useEffect(() => {
    dispatch(restoreSession())
  }, [dispatch])

  useEffect(() => {
    const titles = {
      '/': 'Home',
      '/login': 'Sign In',
      '/signup': 'Create Account',
      '/profile': 'Profile',
    }
    document.title = titles[location.pathname] || 'Workspace'
  }, [location.pathname])

  const handleSignOut = () => {
    dispatch(logoutUser())
    navigate('/', { replace: true })
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <HomePage
            user={user}
            onOpenProfile={() => navigate('/profile')}
            onSignIn={() => navigate('/login')}
            onSignUp={() => {
              dispatch(clearSignupEmail())
              navigate('/signup')
            }}
            onSignOut={handleSignOut}
            logoutStatus={logoutStatus}
            logoutError={logoutError}
          />
        }
      />
      <Route
        path="/login"
        element={
          user ? (
            <Navigate to="/" replace />
          ) : (
            <LoginPage
              initialEmail={signupEmail}
              sessionError={sessionError}
              signupMessage={
                signupEmail
                  ? 'Account created. Please sign in with your password.'
                  : ''
              }
              onSwitchToSignup={() => {
                dispatch(clearSignupEmail())
                navigate('/signup')
              }}
            />
          )
        }
      />
      <Route
        path="/signup"
        element={
          user ? (
            <Navigate to="/" replace />
          ) : (
            <SignupPage onSwitchToLogin={() => navigate('/login')} />
          )
        }
      />
      <Route
        path="/profile"
        element={
          sessionStatus === 'idle' || sessionStatus === 'loading' ? (
            <main
              aria-busy="true"
              className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-600"
            >
              Checking your session...
            </main>
          ) : user ? (
            <ProfilePage
              user={user}
              onBackToHome={() => navigate('/')}
              onSignOut={handleSignOut}
              logoutStatus={logoutStatus}
              logoutError={logoutError}
            />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
