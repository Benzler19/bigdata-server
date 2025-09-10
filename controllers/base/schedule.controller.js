// Controllers/base/schedule.controller.js

const { ScheduleService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getScheduleBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ScheduleService.getScheduleBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getScheduleById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ScheduleService.getScheduleById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertSchedule = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ScheduleService.insertSchedule(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateScheduleById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ScheduleService.updateScheduleById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteScheduleById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ScheduleService.deleteScheduleById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
