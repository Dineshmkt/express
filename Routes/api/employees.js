const { id } = require('date-fns/locale')
const express = require('express')
const router = express.Router()
const path=require('path')
const employeeController=require('../../controllers/employeeController')

router.route('/')
 .get(employeeController.getAllEmployees)
 .post(employeeController.createNewEmployees)
 .put(employeeController.updateEmployees)
 .delete(employeeController.deleteEmployee)
 router.route('/:id')
 .get(employeeController.getEmployee)

 module.exports = router