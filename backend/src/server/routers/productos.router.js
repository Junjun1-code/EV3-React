const { Router } = require('express')
const productosController = require('../controllers/productos.controller.js')
const authMiddleware = require('../middlewares/auth.middleware.js')

const router = Router()

router.get('/catalog', productosController.ProductfindAll)
router.get('/catalog/:id', productosController.ProductfindById)
router.post('/catalog', authMiddleware, productosController.Productcreate)
router.put('/catalog/:id', authMiddleware, productosController.ProductupdateById)
router.delete('/catalog/:id', authMiddleware, productosController.ProductdeleteById)

module.exports = router
