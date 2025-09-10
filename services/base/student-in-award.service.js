
const { StudentInAwardModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getStudentInAwardBy = (data, connection) => StudentInAwardModel.getStudentInAwardBy(data, connection);
Task.getStudentInAwardById = (data, connection) => StudentInAwardModel.getStudentInAwardById(data, connection);
Task.insertStudentInAward = (data, connection) => StudentInAwardModel.insertStudentInAward(data, connection);
Task.updateStudentInAwardById = (data, connection) => StudentInAwardModel.updateStudentInAwardById(data, connection);
Task.deleteStudentInAwardById = (data, connection) => StudentInAwardModel.deleteStudentInAwardById(data, connection);

module.exports = Task;
