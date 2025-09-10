// Services/base/building.Service.js

const { PeriodService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getPeriodBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await PeriodService.getPeriodBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getPeriodById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await PeriodService.getPeriodById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertPeriod = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await PeriodService.insertPeriod(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updatePeriodById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await PeriodService.updatePeriodById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deletePeriodById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await PeriodService.deletePeriodById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
