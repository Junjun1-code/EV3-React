/* eslint-disable camelcase */
const db = require('../database/db_connect.js')

module.exports.ProductfindAll = () => db('SELECT * FROM productos;')

module.exports.ProductOrderByDiscount = (product_id) => db("SELECT * FROM productos ORDER BY CASE WHEN discount IS NOT NULL THEN 1 ELSE 2 END ASC, nombre ASC RETURNING *;", [product_id])

module.exports.ProductfindById = (product_id) => db('SELECT * FROM productos WHERE product_id = $1;', [product_id])

module.exports.Productcreate = ({ product_name, product_desc, price, discount, img_url, stock }) =>
  db('INSERT INTO productos (product_id, product_name, product_desc, price, discount, img_url, stock) VALUES (DEFAULT, $1, $2, $3, $4, $5, $6) RETURNING *;', [product_name, product_desc, price, discount, img_url, stock])

// eslint-disable-next-line camelcase
module.exports.ProductupdateById = (product_id, { product_name, product_desc, price, discount, img_url, stock }) =>
  db('UPDATE productos SET product_name = $2, product_desc=$3, price = $4, discount = $5, img_url = $6, stock = $7 WHERE product_id = $1 RETURNING *;', [product_id, product_name, product_desc, price, discount, img_url, stock])

module.exports.ProductdeleteById = (product_id) => db('DELETE FROM productos WHERE product_id = $1 RETURNING *;', [product_id])
