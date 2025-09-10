// services/base/building.service.js
const { EducationModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getEducationBy = (data, connection) => EducationModel.getEducationBy(data, connection);
Task.getEducationById = (data, connection) => EducationModel.getEducationById(data, connection);
Task.insertEducation = (data, connection) => EducationModel.insertEducation(data, connection);
Task.updateEducationById = (data, connection) => EducationModel.updateEducationById(data, connection);
Task.deleteEducationById = (data, connection) => EducationModel.deleteEducationById(data, connection);

module.exports = Task;
