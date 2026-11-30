const { Router } = require('express')
const authMiddleware = require('../middlewares/auth.middleware.js')
const usuariosController = require('../controllers/usuarios.controller.js')

const router = Router()

router.get('/user', authMiddleware, usuariosController.getAllUsers)
router.get('/user/me/role', authMiddleware, usuariosController.getMyRole)


module.exports = router
