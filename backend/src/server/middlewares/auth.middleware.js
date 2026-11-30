const neonAuthBaseUrlValue = process.env.VITE_NEON_AUTH_URL

if (!neonAuthBaseUrlValue) {
  throw new Error('VITE_NEON_AUTH_URL must be set to the Neon Auth base URL')
}

const neonAuthBaseUrl = new URL(neonAuthBaseUrlValue)
if (neonAuthBaseUrl.protocol !== 'https:') {
  throw new Error('VITE_NEON_AUTH_URL must use HTTPS')
}

const neonAuthOrigin = neonAuthBaseUrl.origin
const authPath = neonAuthBaseUrl.pathname.replace(/\/+$/, '')
const jwksUrl = new URL(`${authPath}/.well-known/jwks.json`, neonAuthOrigin)

const neonVerifier = import('jose').then(({ createRemoteJWKSet, jwtVerify }) => ({
  JWKS: createRemoteJWKSet(jwksUrl),
  jwtVerify
}))

const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization
  const bearerMatch = /^Bearer\s+([^\s]+)$/i.exec(authHeader || '')

  if (!bearerMatch) {
    return res.status(401).json({ status: false, code: 401, message: 'Token no proporcionado o formato incorrecto' })
  }

  let payload
  try {
    const { JWKS, jwtVerify } = await neonVerifier
    const result = await jwtVerify(bearerMatch[1], JWKS, {
      algorithms: ['EdDSA'],
      issuer: neonAuthOrigin,
      audience: neonAuthOrigin
    })
    payload = result.payload
  } catch (error) {
    const invalidToken = error.code?.startsWith('ERR_JWT_') ||
      error.code?.startsWith('ERR_JWS_') ||
      error.code === 'ERR_JWKS_NO_MATCHING_KEY'

    if (invalidToken) {
      return res.status(401).json({ status: false, code: 401, message: 'Token de Neon Auth inválido o expirado' })
    }

    console.error('Neon Auth token verification failed:', error.message)
    return res.status(503).json({ status: false, code: 503, message: 'No se pudo verificar el token con Neon Auth' })
  }

  req.user = payload
  return next()
}

module.exports = authMiddleware

