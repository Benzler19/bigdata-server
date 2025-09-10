// Services/base/title.service.js

const { DirectorModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}
Task.getDirectorBy = (data, connection) => DirectorModel.getDirectorBy(data, connection);
Task.getDirectorByAcademicYear = (data, connection) => DirectorModel.getDirectorByAcademicYear(data, connection);
Task.insertDirector = (data, connection) => DirectorModel.insertDirector(data, connection);
Task.updateDirectorById = (data, connection) => DirectorModel.updateDirectorById(data, connection);
Task.deleteDirectorById = (data, connection) => DirectorModel.deleteDirectorById(data, connection);

module.exports = Task;
