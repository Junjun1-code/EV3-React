const { Router } = require('express')
const authMiddleware = require('../middlewares/auth.middleware.js')
const requireRole = require('../middlewares/role.middleware.js')
const procesosController = require('../controllers/procesos.controller.js')

const router = Router()

// Rutas para procesos (requiere autenticación)

router.get('/process', authMiddleware, requireRole('seguridad'), procesosController.ProcessfindAll)
router.get('/process/:id', authMiddleware, requireRole('seguridad'), procesosController.ProcessfindById)
router.put('/process/:id', authMiddleware, requireRole('seguridad'), procesosController.ProcessupdateById)
router.delete('/process/:id', authMiddleware, requireRole('seguridad'), procesosController.ProcessdeleteById)

module.exports = router
