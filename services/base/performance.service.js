// services/base/building.service.js
const { PerformanceModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getPerformanceBy = (data, connection) => PerformanceModel.getPerformanceBy(data, connection);
Task.getPerformanceById = (data, connection) => PerformanceModel.getPerformanceById(data, connection);
Task.insertPerformance = (data, connection) => PerformanceModel.insertPerformance(data, connection);
Task.updatePerformanceById = (data, connection) => PerformanceModel.updatePerformanceById(data, connection);
Task.deletePerformanceById = (data, connection) => PerformanceModel.deletePerformanceById(data, connection);

module.exports = Task;
