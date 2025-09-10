// Services/base/building.Service.js

const { PerformanceService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getPerformanceBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await PerformanceService.getPerformanceBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getPerformanceById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await PerformanceService.getPerformanceById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertPerformance = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await PerformanceService.insertPerformance(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updatePerformanceById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await PerformanceService.updatePerformanceById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deletePerformanceById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await PerformanceService.deletePerformanceById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
