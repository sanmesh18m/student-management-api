const express = require('express');
const controller = require('../controllers/studentController');
const asyncHandler = require('../middleware/asyncHandler');
const validateRequest = require('../middleware/validate');
const { createStudentRules, updateStudentRules, idParamRule } = require('../validators/studentValidators');

const router = express.Router();

router.route('/')
  .post(createStudentRules, validateRequest, asyncHandler(controller.createStudent))
  .get(asyncHandler(controller.getStudents));

router.route('/:id')
  .get(idParamRule, validateRequest, asyncHandler(controller.getStudentById))
  .put(idParamRule, createStudentRules, validateRequest, asyncHandler(controller.updateStudent))
  .patch(idParamRule, updateStudentRules, validateRequest, asyncHandler(controller.updateStudent))
  .delete(idParamRule, validateRequest, asyncHandler(controller.deleteStudent));

module.exports = router;
