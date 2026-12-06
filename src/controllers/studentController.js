const Student = require('../models/Student');
const AppError = require('../middleware/AppError');

const SORT_FIELDS = new Set(['name', 'email', 'department', 'year', 'cgpa', 'createdAt', 'updatedAt']);
const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

async function createStudent(req, res) {
  const student = await Student.create({
    name: req.body.name,
    email: req.body.email,
    department: req.body.department,
    year: Number(req.body.year),
    cgpa: Number(req.body.cgpa),
  });

  res.status(201).json({
    success: true,
    message: 'Student created successfully.',
    data: student,
  });
}

async function getStudents(req, res) {
  const page = Math.max(Number.parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(Number.parseInt(req.query.limit, 10) || 10, 1), 100);
  const filter = {};

  if (req.query.department) filter.department = req.query.department;
  if (req.query.year !== undefined) {
    const year = Number(req.query.year);
    if (![1, 2, 3, 4].includes(year)) throw new AppError('year query parameter must be 1, 2, 3, or 4.', 400);
    filter.year = year;
  }
  if (req.query.search) {
    const search = String(req.query.search).trim().slice(0, 80);
    if (search) {
      const pattern = new RegExp(escapeRegex(search), 'i');
      filter.$or = [{ name: pattern }, { email: pattern }];
    }
  }

  const requestedSort = String(req.query.sort || 'createdAt');
  const sortField = SORT_FIELDS.has(requestedSort) ? requestedSort : 'createdAt';
  const sortDirection = req.query.order === 'asc' ? 1 : -1;
  const skip = (page - 1) * limit;

  const [students, total] = await Promise.all([
    Student.find(filter).sort({ [sortField]: sortDirection }).skip(skip).limit(limit).lean(),
    Student.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    count: students.length,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      hasNextPage: page * limit < total,
      hasPreviousPage: page > 1,
    },
    data: students.map((student) => ({ ...student, id: student._id.toString(), _id: undefined, __v: undefined })),
  });
}

async function getStudentById(req, res) {
  const student = await Student.findById(req.params.id);
  if (!student) throw new AppError('Student not found.', 404);
  res.status(200).json({ success: true, data: student });
}

async function updateStudent(req, res) {
  const updates = { ...req.body };
  if (updates.year !== undefined) updates.year = Number(updates.year);
  if (updates.cgpa !== undefined) updates.cgpa = Number(updates.cgpa);

  const student = await Student.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
    context: 'query',
  });
  if (!student) throw new AppError('Student not found.', 404);

  res.status(200).json({ success: true, message: 'Student updated successfully.', data: student });
}

async function deleteStudent(req, res) {
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) throw new AppError('Student not found.', 404);

  res.status(200).json({ success: true, message: 'Student deleted successfully.', data: { id: student.id } });
}

module.exports = { createStudent, getStudents, getStudentById, updateStudent, deleteStudent };
