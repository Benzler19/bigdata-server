// services/base/building.service.js
const { TraditionModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getTraditionBy = (data, connection) => TraditionModel.getTraditionBy(data, connection);
Task.getTraditionById = (data, connection) => TraditionModel.getTraditionById(data, connection);
Task.insertTradition = (data, connection) => TraditionModel.insertTradition(data, connection);
Task.updateTraditionById = (data, connection) => TraditionModel.updateTraditionById(data, connection);
Task.deleteTraditionById = (data, connection) => TraditionModel.deleteTraditionById(data, connection);

module.exports = Task;
