// Services/base/building.Service.js

const { SubClassTimeService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getSubClassTimeBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await SubClassTimeService.getSubClassTimeBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getSubClassTimeById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await SubClassTimeService.getSubClassTimeById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertSubClassTime = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SubClassTimeService.insertSubClassTime(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateSubClassTimeById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SubClassTimeService.updateSubClassTimeById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteSubClassTimeById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SubClassTimeService.deleteSubClassTimeById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
