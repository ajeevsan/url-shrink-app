const express = require('express')
const router = express.Router()
const {shortner, getShort} = require('../controllers/up-downController')

router.post('/shorten', shortner)
router.get('/:uid', getShort)

module.exports = router