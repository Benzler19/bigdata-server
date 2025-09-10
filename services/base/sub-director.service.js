// Services/base/title.service.js

const { SubDirectorModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getSubDirectorBy = (data, connection) => SubDirectorModel.getSubDirectorBy(data, connection);
Task.getSubDirectorByAcademicYear = (data, connection) => SubDirectorModel.getSubDirectorByAcademicYear(data, connection);
Task.insertSubDirector = (data, connection) => SubDirectorModel.insertSubDirector(data, connection);
Task.updateSubDirectorById = (data, connection) => SubDirectorModel.updateSubDirectorById(data, connection);
Task.deleteSubDirectorById = (data, connection) => SubDirectorModel.deleteSubDirectorById(data, connection);

module.exports = Task;
