// Controllers/teacher-time.controller.js

const { TeacherTimeService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getTeacherTimeBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await TeacherTimeService.getTeacherTimeBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getTeacherTimeSummaryBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await TeacherTimeService.getTeacherTimeSummaryBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getTeacherTimeSubjectBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await TeacherTimeService.getTeacherTimeSubjectBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});
Task.getTeacherTimeBySubClass = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await TeacherTimeService.getTeacherTimeBySubClass(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getTeacherTimeById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await TeacherTimeService.getTeacherTimeById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertTeacherTime = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TeacherTimeService.insertTeacherTime(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateTeacherTimeById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TeacherTimeService.updateTeacherTimeById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteTeacherTimeById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TeacherTimeService.deleteTeacherTimeById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
