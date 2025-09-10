// Services/base/building.Service.js

const { WorkAwardService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getWorkAwardBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await WorkAwardService.getWorkAwardBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getWorkAwardById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await WorkAwardService.getWorkAwardById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertWorkAward = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await WorkAwardService.insertWorkAward(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateWorkAwardById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await WorkAwardService.updateWorkAwardById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteWorkAwardById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await WorkAwardService.deleteWorkAwardById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
