// services/base/education-type.service.js
const { EducationTypeModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getEducationTypeBy = (data, connection) => EducationTypeModel.getEducationTypeBy(data, connection);
Task.getEducationTypeById = (data, connection) => EducationTypeModel.getEducationTypeById(data, connection);
Task.insertEducationType = (data, connection) => EducationTypeModel.insertEducationType(data, connection);
Task.updateEducationTypeById = (data, connection) => EducationTypeModel.updateEducationTypeById(data, connection);
Task.deleteEducationTypeById = (data, connection) => EducationTypeModel.deleteEducationTypeById(data, connection);

module.exports = Task;
