// Services/base/building.Service.js

const { EventScheduleService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getEventScheduleBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await EventScheduleService.getEventScheduleBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getEventScheduleBySchoolGroup = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await EventScheduleService.getEventScheduleBySchoolGroup(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getEventScheduleById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await EventScheduleService.getEventScheduleById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertEventSchedule = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await EventScheduleService.insertEventSchedule(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateEventScheduleId = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await EventScheduleService.updateEventScheduleId(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteEventScheduleId = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await EventScheduleService.deleteEventScheduleId(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;