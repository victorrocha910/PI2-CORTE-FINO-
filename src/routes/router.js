const express = require("express");
const controller = require("../Controllers/controller");

const router = express.Router(); 
let controllerCF = new controller();

router.get('/', controllerCF.index);

module.exports = router;
