// Services/base/building.Service.js

const { EstimateService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getEstimateBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await EstimateService.getEstimateBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getEstimateById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await EstimateService.getEstimateById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertEstimate = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await EstimateService.insertEstimate(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateEstimateById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await EstimateService.updateEstimateById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteEstimateById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await EstimateService.deleteEstimateById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;