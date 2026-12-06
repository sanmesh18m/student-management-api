const { body, param } = require('express-validator');
const { DEPARTMENTS, YEARS } = require('../models/Student');

const studentFields = () => [
  body('name').trim().isLength({ min: 2, max: 80 }).withMessage('Name must be between 2 and 80 characters.'),
  body('email').trim().isEmail().withMessage('A valid email address is required.').isLength({ max: 120 }).withMessage('Email cannot exceed 120 characters.'),
  body('department').isIn(DEPARTMENTS).withMessage(`Department must be one of: ${DEPARTMENTS.join(', ')}.`),
  body('year').isInt({ min: 1, max: 4 }).withMessage('Year must be an integer from 1 to 4.'),
  body('cgpa').isFloat({ min: 0, max: 10 }).withMessage('CGPA must be a number from 0 to 10.'),
];

const createStudentRules = [
  ...studentFields(),
  body().custom((value) => {
    const allowed = ['name', 'email', 'department', 'year', 'cgpa'];
    const unknown = Object.keys(value || {}).filter((key) => !allowed.includes(key));
    if (unknown.length) throw new Error(`Unknown field(s): ${unknown.join(', ')}.`);
    return true;
  }),
];

const updateStudentRules = [
  ...studentFields().map((rule) => rule.optional()),
  body().custom((value) => {
    const allowed = ['name', 'email', 'department', 'year', 'cgpa'];
    const keys = Object.keys(value || {});
    const unknown = keys.filter((key) => !allowed.includes(key));
    if (unknown.length) throw new Error(`Unknown field(s): ${unknown.join(', ')}.`);
    if (keys.length === 0) throw new Error('Provide at least one student field to update.');
    return true;
  }),
];

const idParamRule = [param('id').isMongoId().withMessage('Student ID must be a valid MongoDB ObjectId.')];

module.exports = { createStudentRules, updateStudentRules, idParamRule };
