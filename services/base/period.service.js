// services/base/building.service.js
const { PeriodModel,ScheduleModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getPeriodBy = (data, connection) => PeriodModel.getPeriodBy(data, connection);
Task.getPeriodById = (data, connection) => PeriodModel.getPeriodById(data, connection);
Task.insertPeriod = async (data, connection) => {
    const schedule = await ScheduleModel.insertSchedule(data, connection)
    data.schedule_table_uuid = schedule.data.insertId
    await PeriodModel.insertPeriod(data, connection)
}
Task.updatePeriodById = async (data, connection) => 
{
    await ScheduleModel.updateScheduleById(data, connection)
    await PeriodModel.updatePeriodById(data, connection)
}
Task.deletePeriodById = (data, connection) => PeriodModel.deletePeriodById(data, connection);

module.exports = Task;
