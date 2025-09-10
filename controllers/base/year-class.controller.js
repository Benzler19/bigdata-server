// Controllers/title.controller.js

const { YearClassService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getYearClassBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await YearClassService.getYearClassBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getYearClassById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await YearClassService.getYearClassById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertYearClass = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await YearClassService.insertYearClass(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateYearClassById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await YearClassService.updateYearClassById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteYearClassById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await YearClassService.deleteYearClassById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
