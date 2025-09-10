// services/base/building.service.js
const { EventModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getEventBy = (data, connection) => EventModel.getEventBy(data, connection);
Task.getEventById = (data, connection) => EventModel.getEventById(data, connection);
Task.insertEvent = (data, connection) => EventModel.insertEvent(data, connection);
Task.updateEventById = (data, connection) => EventModel.updateEventById(data, connection);
Task.deleteEventById = (data, connection) => EventModel.deleteEventById(data, connection);

module.exports = Task;
