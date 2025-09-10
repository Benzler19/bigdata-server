// services/base/building.service.js
const { GpaModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getGpaBy = (data, connection) => GpaModel.getGpaBy(data, connection);
Task.getGpaById = (data, connection) => GpaModel.getGpaById(data, connection);
Task.insertGpa = (data, connection) => GpaModel.insertGpa(data, connection);
Task.updateGpaById = (data, connection) => GpaModel.updateGpaById(data, connection);
Task.deleteGpaById = (data, connection) => GpaModel.deleteGpaById(data, connection);

module.exports = Task;
