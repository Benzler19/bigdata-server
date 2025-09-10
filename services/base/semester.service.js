const { SemesterModel } = require('../../models');

const Task = function (task) {
    this.task = task.task;
};

Task.getSemesterBy = (data, connection) => SemesterModel.getSemesterBy(data, connection);
Task.getSemesterById = (data, connection) => SemesterModel.getSemesterById(data, connection);
Task.insertSemester = (data, connection) => SemesterModel.insertSemester(data, connection);
Task.updateSemesterById = (data, connection) => SemesterModel.updateSemesterById(data, connection);
Task.deleteSemesterById = (data, connection) => SemesterModel.deleteSemesterById(data, connection);

module.exports = Task;
