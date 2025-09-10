// Services/base/building.Service.js

const { GpaService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getGpaBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await GpaService.getGpaBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getGpaById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await GpaService.getGpaById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertGpa = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await GpaService.insertGpa(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateGpaById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await GpaService.updateGpaById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteGpaById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await GpaService.deleteGpaById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
