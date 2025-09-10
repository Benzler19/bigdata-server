// Controllers/base/ScheduleTime.controller.js

const { ScheduleTimeService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getScheduleTimeBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ScheduleTimeService.getScheduleTimeBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getScheduleTimeById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ScheduleTimeService.getScheduleTimeById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertScheduleTime = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ScheduleTimeService.insertScheduleTime(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateScheduleTimeById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ScheduleTimeService.updateScheduleTimeById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteScheduleTimeById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ScheduleTimeService.deleteScheduleTimeById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
