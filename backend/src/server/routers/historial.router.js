const { Router } = require('express')
const authMiddleware = require('../middlewares/auth.middleware.js')
const requireRole = require('../middlewares/role.middleware.js')
const historialController = require('../controllers/historial.controller.js')

const router = Router()

// Rutas para procesos (requiere autenticación)

router.get('/history', authMiddleware, requireRole('gestor de usuarios', 'seguridad', 'marketing'), historialController.HistoryfindAll)
router.get('/history/:id', authMiddleware, requireRole('gestor de usuarios', 'seguridad', 'marketing'), historialController.HistoryfindById)
router.post('/history', authMiddleware, requireRole('gestor de usuarios', 'seguridad', 'marketing'), historialController.Historycreate)

module.exports = router
