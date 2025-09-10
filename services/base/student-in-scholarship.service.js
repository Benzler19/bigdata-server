// services/base/award.service.js

const { StudentInScholarshipModel } = require('../../models');

const Task = function (task) {
    this.task = task.task;
};

Task.getStudentInScholarshipBy = (data, connection) => StudentInScholarshipModel.getStudentInScholarshipBy(data, connection);
Task.getStudentInScholarshipById = (data, connection) => StudentInScholarshipModel.getStudentInScholarshipById(data, connection);
Task.insertStudentInScholarship = (data, connection) => StudentInScholarshipModel.insertStudentInScholarship(data, connection);
Task.updateStudentInScholarshipById = (data, connection) => StudentInScholarshipModel.updateStudentInScholarshipById(data, connection);
Task.deleteStudentInScholarshipById = (data, connection) => StudentInScholarshipModel.deleteStudentInScholarshipById(data, connection);
Task.deleteAllStudentInScholarshipById = (data, connection) => StudentInScholarshipModel.deleteAllStudentInScholarshipById(data, connection);

module.exports = Task;
