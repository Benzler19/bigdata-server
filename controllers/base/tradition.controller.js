// Services/base/building.Service.js

const { TraditionService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getTraditionBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await TraditionService.getTraditionBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getTraditionById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await TraditionService.getTraditionById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertTradition = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TraditionService.insertTradition(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateTraditionById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TraditionService.updateTraditionById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteTraditionById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TraditionService.deleteTraditionById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
