const mongoose = require('mongoose');

const DEPARTMENTS = ['Computer', 'IT', 'ENTC', 'Mechanical', 'Civil', 'Electrical', 'Other'];
const YEARS = [1, 2, 3, 4];

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Student name is required.'],
      trim: true,
      minlength: [2, 'Name must contain at least 2 characters.'],
      maxlength: [80, 'Name cannot exceed 80 characters.'],
    },
    email: {
      type: String,
      required: [true, 'Email is required.'],
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: [120, 'Email cannot exceed 120 characters.'],
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email address.'],
    },
    department: {
      type: String,
      required: [true, 'Department is required.'],
      enum: { values: DEPARTMENTS, message: 'Department must be one of: ' + DEPARTMENTS.join(', ') },
    },
    year: {
      type: Number,
      required: [true, 'Academic year is required.'],
      enum: { values: YEARS, message: 'Year must be 1, 2, 3, or 4.' },
    },
    cgpa: {
      type: Number,
      required: [true, 'CGPA is required.'],
      min: [0, 'CGPA cannot be less than 0.'],
      max: [10, 'CGPA cannot be greater than 10.'],
    },
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: {
      transform(_doc, ret) {
        ret.id = ret._id.toString();
        delete ret._id;
        return ret;
      },
    },
  }
);

studentSchema.index({ name: 1 });
studentSchema.index({ department: 1, year: 1 });

module.exports = mongoose.model('Student', studentSchema);
module.exports.DEPARTMENTS = DEPARTMENTS;
module.exports.YEARS = YEARS;
