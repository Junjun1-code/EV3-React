const express = require('express')
const errorsController = require('../controllers/errors.controller.js')

const router = express.Router()

router.use(errorsController.notFound)

module.exports = router
