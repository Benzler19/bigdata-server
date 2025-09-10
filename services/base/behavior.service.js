// services/base/award.service.js

const { BehaviorModel } = require('../../models');

const Task = function (task) {
    this.task = task.task;
};

Task.getBehaviorBy = (data, connection) => BehaviorModel.getBehaviorBy(data, connection);
Task.getBehaviorById = (data, connection) => BehaviorModel.getBehaviorById(data, connection);
Task.insertBehavior = (data, connection) => BehaviorModel.insertBehavior(data, connection);
Task.updateBehaviorById = (data, connection) => BehaviorModel.updateBehaviorById(data, connection);
Task.deleteBehaviorById = (data, connection) => BehaviorModel.deleteBehaviorById(data, connection);

module.exports = Task;
