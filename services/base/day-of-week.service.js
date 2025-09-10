// services/base/building.service.js
const { DayOfWeekModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getDayOfWeekBy = (data, connection) => DayOfWeekModel.getDayOfWeekBy(data, connection);
Task.getDayOfWeekById = (data, connection) => DayOfWeekModel.getDayOfWeekById(data, connection);
Task.insertDayOfWeek = (data, connection) => DayOfWeekModel.insertDayOfWeek(data, connection);
Task.updateDayOfWeekById = (data, connection) => DayOfWeekModel.updateDayOfWeekById(data, connection);
Task.deleteDayOfWeekById = (data, connection) => DayOfWeekModel.deleteDayOfWeekById(data, connection);

module.exports = Task;
