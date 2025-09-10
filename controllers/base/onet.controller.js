// Services/base/building.Service.js

const { OnetService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getOnetBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await OnetService.getOnetBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getOnetById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await OnetService.getOnetById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertOnet = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await OnetService.insertOnet(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateOnetById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await OnetService.updateOnetById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteOnetById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await OnetService.deleteOnetById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
