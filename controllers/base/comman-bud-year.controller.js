// Controllers/classroom.controller.js

const { CommanBudYearService } = require('../../services');

const Task = function (Task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}

Task.getCommanBudYearBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await CommanBudYearService.getCommanBudYearBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getCommanBudYearById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await CommanBudYearService.getCommanBudYearById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertCommanBudYear = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await CommanBudYearService.insertCommanBudYear(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateCommanBudYearById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await CommanBudYearService.updateCommanBudYearById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteCommanBudYearById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await CommanBudYearService.deleteCommanBudYearById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
