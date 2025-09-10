// services/base/building.service.js
const { WorkAwardModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getWorkAwardBy = (data, connection) => WorkAwardModel.getWorkAwardBy(data, connection);
Task.getWorkAwardById = (data, connection) => WorkAwardModel.getWorkAwardById(data, connection);
Task.insertWorkAward = (data, connection) => WorkAwardModel.insertWorkAward(data, connection);
Task.updateWorkAwardById = (data, connection) => WorkAwardModel.updateWorkAwardById(data, connection);
Task.deleteWorkAwardById = (data, connection) => WorkAwardModel.deleteWorkAwardById(data, connection);

module.exports = Task;
