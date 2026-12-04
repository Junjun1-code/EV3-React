const db = require('../database/db_connect.js')

const userFields = `
  u.id,
  u.name,
  u.email,
  u.image,
  to_jsonb(u)->>'role' AS role
`

const getUserById = async (id) => {
  const result = await db(
    `SELECT ${userFields} FROM neon_auth."user" u WHERE u.id = $1;`,
    [id]
  )
  return result[0] ?? null
}

const getAllUsers = () => db(
  `SELECT ${userFields} FROM neon_auth."user" u ORDER BY u."createdAt" DESC;`
)

const getRoleByEmail = async (email) => {
  const result = await db(
    `SELECT to_jsonb(u)->>'role' AS role
     FROM neon_auth."user" u
     WHERE LOWER(u.email) = LOWER($1)
     LIMIT 1;`,
    [email]
  )
  return result[0]?.role ?? null
}

const updateUser = async (id, { name, email, image }) => {
  if (id == null || id === '') {
    throw new Error('ID de usuario es obligatorio')
  }

  const updates = []
  const values = []

  if (name !== undefined) {
    if (typeof name !== 'string' || !name.trim()) {
      throw new Error('El nombre no puede estar vacío')
    }
    values.push(name.trim())
    updates.push(`name = $${values.length}`)
  }

  if (email !== undefined) {
    if (typeof email !== 'string' || !email.trim()) {
      throw new Error('El email no puede estar vacío')
    }
    values.push(email.trim())
    updates.push(`email = $${values.length}`)
  }

  if (image !== undefined) {
    if (image !== null && typeof image !== 'string') {
      throw new Error('La imagen debe ser una URL o null')
    }
    values.push(image)
    updates.push(`image = $${values.length}`)
  }

  if (updates.length === 0) {
    throw new Error('Debe proporcionar al menos un campo para actualizar')
  }

  updates.push('"updatedAt" = NOW()')
  values.push(id)

  const result = await db(
    `UPDATE neon_auth."user" AS u
     SET ${updates.join(', ')}
     WHERE u.id = $${values.length}
     RETURNING u.id, u.name, u.email, u."emailVerified", u.image, u."createdAt", u."updatedAt", to_jsonb(u)->>'role' AS role;`,
    values
  )
  return result[0] ?? null
}

const deleteUser = async (id) => {
  if (id == null || id === '') {
    throw new Error('ID de usuario es obligatorio')
  }

  const result = await db(
    'DELETE FROM neon_auth."user" WHERE id = $1 RETURNING id;',
    [id]
  )
  return result[0] ?? null
}

module.exports = {
  getUserById,
  getAllUsers,
  getRoleByEmail,
  updateUser,
  deleteUser
}
