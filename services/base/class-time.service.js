// services/base/class-time.service.js

const { ClassTimeModel } = require('../../models');

const Task = function (task) {
    this.task = task.task;
};

Task.getClassTimeBy = (data, connection) => ClassTimeModel.getClassTimeBy(data, connection);
Task.getAdminClassTimeBy = (data, connection) => ClassTimeModel.getAdminClassTimeBy(data, connection);
Task.getClassTimeById = (data, connection) => ClassTimeModel.getClassTimeById(data, connection);
Task.insertClassTime = (data, connection) => ClassTimeModel.insertClassTime(data, connection);
Task.updateClassTimeById = (data, connection) => ClassTimeModel.updateClassTimeById(data, connection);
Task.deleteClassTimeById = (data, connection) => ClassTimeModel.deleteClassTimeById(data, connection);

module.exports = Task;
