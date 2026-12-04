const { getRoleByEmail } = require('../models/usuarios.model.js')

const requireRole = (...allowedRoles) => async (req, res, next) => {
  const email = req.user?.email

  if (!email) {
    return res.status(401).json({
      status: false,
      message: 'No se pudo identificar al usuario'
    })
  }

  let role
  try {
    role = await getRoleByEmail(email)
  } catch (error) {
    console.error('Error al comprobar el rol:', error.message)
    return res.status(500).json({
      status: false,
      message: 'No se pudieron comprobar los permisos'
    })
  }

  if (!role || !allowedRoles.includes(role)) {
    return res.status(403).json({
      status: false,
      message: 'No tienes permiso para acceder a esta ruta'
    })
  }

  req.user.role = role
  return next()
}

module.exports = requireRole