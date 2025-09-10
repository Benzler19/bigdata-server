// services/base/schedule.service.js

const { ScheduleModel,PeriodModel } = require('../../models');

const Task = function (task) {
    this.task = task.task;
};

Task.getScheduleBy = (data, connection) => ScheduleModel.getScheduleBy(data, connection);
Task.getScheduleById = (data, connection) => ScheduleModel.getScheduleById(data, connection);
Task.insertSchedule = (data, connection) => ScheduleModel.insertSchedule(data, connection);
Task.updateScheduleById = (data, connection) => ScheduleModel.updateScheduleById(data, connection);
Task.deleteScheduleById = async (data, connection) => {
    await PeriodModel.deletePeriodById(data, connection)
    await ScheduleModel.deleteScheduleById(data, connection)
}

module.exports = Task;
