// services/base/building.service.js
const { EventScheduleModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getEventScheduleBy = (data, connection) => EventScheduleModel.getEventScheduleBy(data, connection);
Task.getEventScheduleBySchoolGroup = (data, connection) => EventScheduleModel.getEventScheduleBySchoolGroup(data, connection);
Task.getEventScheduleById = (data, connection) => EventScheduleModel.getEventScheduleById(data, connection);
Task.insertEventSchedule = (data, connection) => EventScheduleModel.insertEventSchedule(data, connection);
Task.updateEventScheduleId = (data, connection) => EventScheduleModel.updateEventScheduleId(data, connection);
Task.deleteEventScheduleId = (data, connection) => EventScheduleModel.deleteEventScheduleId(data, connection);

module.exports = Task;
