// services/base/building.service.js
const { AccumulatedPayModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getAccumulatedPayBy = (data, connection) => AccumulatedPayModel.getAccumulatedPayBy(data, connection);
Task.getAccumulatedPayById = (data, connection) => AccumulatedPayModel.getAccumulatedPayById(data, connection);
Task.insertAccumulatedPay = (data, connection) => AccumulatedPayModel.insertAccumulatedPay(data, connection);
Task.updateAccumulatedPayById = (data, connection) => AccumulatedPayModel.updateAccumulatedPayById(data, connection);
Task.deleteAccumulatedPayById = (data, connection) => AccumulatedPayModel.deleteAccumulatedPayById(data, connection);

module.exports = Task;
