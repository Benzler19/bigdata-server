// Services/base/building.Service.js

const { AcademicCalendarService } = require('../../services');

const Task = function (task) {

    this.task = task.task;
}

Task.getAcademicCalendarBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await AcademicCalendarService.getAcademicCalendarBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getAcademicCalendarById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await AcademicCalendarService.getAcademicCalendarById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertAcademicCalendar = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AcademicCalendarService.insertAcademicCalendar(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateAcademicCalendarById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AcademicCalendarService.updateAcademicCalendarById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteAcademicCalendarById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AcademicCalendarService.deleteAcademicCalendarById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
