// services/base/building.service.js
const { RegaliaModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getRegaliaBy = (data, connection) => RegaliaModel.getRegaliaBy(data, connection);
Task.insertRegalia = (data, connection) => RegaliaModel.insertRegalia(data, connection);
Task.deleteRegaliaById = (data, connection) => RegaliaModel.deleteRegaliaById(data, connection);

module.exports = Task;
