// Controllers/position.controller.js

const { PositionService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getPositionBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await PositionService.getPositionBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getPositionById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await PositionService.getPositionById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertPosition = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await PositionService.insertPosition(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updatePositionById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await PositionService.updatePositionById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deletePositionById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await PositionService.deletePositionById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
