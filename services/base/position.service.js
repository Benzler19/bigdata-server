// Services/base/position.service.js

const { PositionModel } = require('../../models');

const Task = function (Task) {
    this.Task = Task.Task
}

Task.getPositionBy = (data, connection) => PositionModel.getPositionBy(data, connection);
Task.getPositionById = (data, connection) => PositionModel.getPositionById(data, connection);
Task.insertPosition = (data, connection) => PositionModel.insertPosition(data, connection);
Task.updatePositionById = (data, connection) => PositionModel.updatePositionById(data, connection);
Task.deletePositionById = (data, connection) => PositionModel.deletePositionById(data, connection);

module.exports = Task;
