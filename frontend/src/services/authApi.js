const apiUrl = (
  import.meta.env.DEV
    ? import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000'
    : '/api'
).replace(/\/+$/, '')

class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.status = status
  }
}

async function request(path, { method = 'GET', payload, timeout = 8000 } = {}) {
  const options = {
    method,
    credentials: 'include',
    signal: AbortSignal.timeout(timeout),
  }
  if (payload !== undefined) {
    if (payload instanceof FormData) {
      options.body = payload
    } else {
      options.headers = { 'Content-Type': 'application/json' }
      options.body = JSON.stringify(payload)
    }
  }

  let response
  try {
    response = await fetch(`${apiUrl}${path}`, options)
  } catch (error) {
    if (error instanceof Error && error.name === 'TimeoutError') {
      throw new Error(
        'FastAPI did not respond in time. Check that the backend is running.',
      )
    }
    throw error
  }
  if (response.status === 204) {
    return null
  }

  let result
  try {
    result = await response.json()
  } catch {
    throw new Error('The server returned an invalid response.')
  }

  if (!response.ok) {
    const detail = Array.isArray(result.detail)
      ? result.detail.map((issue) => issue.msg).join(' ')
      : result.detail
    throw new ApiError(
      detail || 'The request could not be completed.',
      response.status,
    )
  }

  return result
}

export function signupRequest(payload) {
  return request('/auth/signup', { method: 'POST', payload })
}

export function loginRequest(payload) {
  return request('/auth/login', { method: 'POST', payload })
}

export function updateProfileRequest(payload) {
  return request('/auth/me', { method: 'PATCH', payload })
}

export function uploadProfilePictureRequest(file) {
  const formData = new FormData()
  formData.append('file', file)
  return request('/auth/me/profile-picture', {
    method: 'POST',
    payload: formData,
    timeout: 30000,
  })
}

export async function getCurrentUser() {
  try {
    return await request('/auth/me')
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      return null
    }
    throw error
  }
}

export function logoutRequest() {
  return request('/auth/logout', { method: 'POST' })
}


