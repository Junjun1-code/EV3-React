const db = require('../database/db_connect.js')

module.exports.getAllUsers = () => db('SELECT name, email, createdAt, role, banned FROM user;')
module.exports.getMyUser = (id) => db('SELECT role FROM user WHERE id = $1;', [id])

