// services/base/building.service.js
const { GradeModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getGradeBy = (data, connection) => GradeModel.getGradeBy(data, connection);
Task.getGradeStudentClassBy = (data, connection) => GradeModel.getGradeStudentClassBy(data, connection);
Task.getGradeSubjectBy = (data, connection) => GradeModel.getGradeSubjectBy(data, connection);
Task.getGradeById = (data, connection) => GradeModel.getGradeById(data, connection);
Task.insertGrade = (data, connection) => GradeModel.insertGrade(data, connection);
Task.updateGradeById = (data, connection) => GradeModel.updateGradeById(data, connection);
Task.deleteGradeById = (data, connection) => GradeModel.deleteGradeById(data, connection);

module.exports = Task;
