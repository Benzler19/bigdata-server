const { StrategicModel } = require('../../models');

const Task = function (task) {
    this.task = task.task;
};

Task.getStrategicBy = (data, connection) => StrategicModel.getStrategicBy(data, connection);
Task.getStrategicById = (data, connection) => StrategicModel.getStrategicById(data, connection);
Task.insertStrategic = (data, connection) => StrategicModel.insertStrategic(data, connection);
Task.updateStrategicById = (data, connection) => StrategicModel.updateStrategicById(data, connection);
Task.deleteStrategicById = (data, connection) => StrategicModel.deleteStrategicById(data, connection);

module.exports = Task;
