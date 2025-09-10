// Services/base/building.Service.js

const { AccumulatedPayService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getAccumulatedPayBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await AccumulatedPayService.getAccumulatedPayBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getAccumulatedPayById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await AccumulatedPayService.getAccumulatedPayById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertAccumulatedPay = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AccumulatedPayService.insertAccumulatedPay(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateAccumulatedPayById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AccumulatedPayService.updateAccumulatedPayById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteAccumulatedPayById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AccumulatedPayService.deleteAccumulatedPayById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
