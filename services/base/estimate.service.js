// services/base/building.service.js
const { EstimateModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getEstimateBy = (data, connection) => EstimateModel.getEstimateBy(data, connection);
Task.getEstimateById = (data, connection) => EstimateModel.getEstimateById(data, connection);
Task.insertEstimate = (data, connection) => EstimateModel.insertEstimate(data, connection);
Task.updateEstimateById = (data, connection) => EstimateModel.updateEstimateById(data, connection);
Task.deleteEstimateById = (data, connection) => EstimateModel.deleteEstimateById(data, connection);

module.exports = Task;
