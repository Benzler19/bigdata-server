// services/base/building.service.js
const { ActivityModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getActivityBy = (data, connection) => ActivityModel.getActivityBy(data, connection);
Task.getActivityById = (data, connection) => ActivityModel.getActivityById(data, connection);
Task.insertActivity = (data, connection) => ActivityModel.insertActivity(data, connection);
Task.updateActivityById = (data, connection) => ActivityModel.updateActivityById(data, connection);
Task.deleteActivityById = (data, connection) => ActivityModel.deleteActivityById(data, connection);

module.exports = Task;
