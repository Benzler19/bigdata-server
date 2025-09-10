// Services/base/building.Service.js

const { RegaliaService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getRegaliaBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await RegaliaService.getRegaliaBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertRegalia = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await RegaliaService.insertRegalia(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteRegaliaById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await RegaliaService.deleteRegaliaById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
