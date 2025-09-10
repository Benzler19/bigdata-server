// services/base/schedule.service.js

const { ScheduleTimeModel,PeriodModel } = require('../../models');

const Task = function (task) {
    this.task = task.task;
};

Task.getScheduleTimeBy = (data, connection) => ScheduleTimeModel.getScheduleTimeBy(data, connection);
Task.getScheduleTimeById = (data, connection) => ScheduleTimeModel.getScheduleTimeById(data, connection);
Task.insertScheduleTime = (data, connection) => ScheduleTimeModel.insertScheduleTime(data, connection);
Task.updateScheduleTimeById = (data, connection) => ScheduleTimeModel.updateScheduleTimeById(data, connection);
Task.deleteScheduleTimeById = async (data, connection) => {
    await PeriodModel.deletePeriodById(data, connection)
    await ScheduleTimeModel.deleteScheduleTimeById(data, connection)
}

module.exports = Task;
