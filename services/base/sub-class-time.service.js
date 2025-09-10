// services/base/sub-class-time.service.js
const { SubClassTimeModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getSubClassTimeBy = (data, connection) => SubClassTimeModel.getSubClassTimeBy(data, connection);
Task.getSubClassTimeById = (data, connection) => SubClassTimeModel.getSubClassTimeById(data, connection);
Task.insertSubClassTime = (data, connection) => SubClassTimeModel.insertSubClassTime(data, connection);
Task.updateSubClassTimeById = (data, connection) => SubClassTimeModel.updateSubClassTimeById(data, connection);
Task.deleteSubClassTimeById = (data, connection) => SubClassTimeModel.deleteSubClassTimeById(data, connection);

module.exports = Task;
