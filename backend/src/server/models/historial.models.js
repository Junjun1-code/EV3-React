/* eslint-disable camelcase */
const db = require('../database/db_connect.js')

module.exports.HistoryfindAll = () => db('SELECT * FROM historial;')

module.exports.HistoryfindById = (change_id) => db('SELECT * FROM historial WHERE change_id = $1;', [change_id])

module.exports.Historycreate = ({ change_type, change_desc, change_value }) =>
  db('INSERT INTO historial (change_id, change_type, change_desc, change_value) VALUES (DEFAULT, $1, $2, $3) RETURNING *;', [change_type, change_desc, change_value])

// // eslint-disable-next-line camelcase
// module.exports.HistoryupdateById = (id, { nombre, descripcion, precio, imagen_url }) =>
//   db('UPDATE historial SET nombre = $2, descripcion=$3, precio = $4, imagen_url = $5 WHERE change_id = $1 RETURNING *;', [id, nombre, descripcion, precio, imagen_url])

// module.exports.HistorydeleteById = (id) => db('DELETE FROM historial WHERE change_id = $1 RETURNING *;', [id])
