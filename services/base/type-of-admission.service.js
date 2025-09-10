// services/base/building.service.js
const { TypeOfAdmissionModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getTypeOfAdmissionBy = (data, connection) => TypeOfAdmissionModel.getTypeOfAdmissionBy(data, connection);
Task.getTypeOfAdmissionById = (data, connection) => TypeOfAdmissionModel.getTypeOfAdmissionById(data, connection);
Task.insertTypeOfAdmission = (data, connection) => TypeOfAdmissionModel.insertTypeOfAdmission(data, connection);
Task.updateTypeOfAdmissionById = (data, connection) => TypeOfAdmissionModel.updateTypeOfAdmissionById(data, connection);
Task.deleteTypeOfAdmissionById = (data, connection) => TypeOfAdmissionModel.deleteTypeOfAdmissionById(data, connection);

module.exports = Task;
