// import {createOffice} from "../offices/office-controller";

var express = require('express')
var router = express.Router()
const controller = require('../offices/office-controller')

router.post('/', controller.createOffice)

module.exports = router