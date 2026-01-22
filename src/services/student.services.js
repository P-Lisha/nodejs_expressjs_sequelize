const { Student } = require("../models"); 

class StudentService {
  async getAllStudents() {
    return await Student.findAll();
  }

  async getStudentById(id) {
    return await Student.findByPk(id);
  }

  async createStudent(data) {
    return await Student.create(data);
  }

  async updateStudent(id, data) {
    const student = await Student.findByPk(id);
    if (!student) return null;
    return await student.update(data);
  }

  async deleteStudent(id) {
    const student = await Student.findByPk(id);
    if (!student) return null;
    await student.destroy();
    return student;
  }
}

module.exports = new StudentService();
