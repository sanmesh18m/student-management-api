const test = require('node:test');
const assert = require('node:assert/strict');
const Student = require('../src/models/Student');

test('Student model exports the expected controlled values', () => {
  assert.deepEqual(Student.DEPARTMENTS, ['Computer', 'IT', 'ENTC', 'Mechanical', 'Civil', 'Electrical', 'Other']);
  assert.deepEqual(Student.YEARS, [1, 2, 3, 4]);
});

test('Student schema rejects missing required fields', async () => {
  const student = new Student({});
  await assert.rejects(student.validate(), (error) => {
    assert.equal(error.name, 'ValidationError');
    assert.ok(error.errors.name);
    assert.ok(error.errors.email);
    assert.ok(error.errors.department);
    assert.ok(error.errors.year);
    assert.ok(error.errors.cgpa);
    return true;
  });
});

test('Student schema enforces CGPA between 0 and 10', async () => {
  const student = new Student({
    name: 'Aarav Patil',
    email: 'aarav@example.com',
    department: 'ENTC',
    year: 2,
    cgpa: 10.5,
  });
  await assert.rejects(student.validate(), (error) => {
    assert.ok(error.errors.cgpa);
    return true;
  });
});
