// Services/base/building.Service.js

const { AmphuresService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getAmphuresBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await AmphuresService.getAmphuresBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getAmphuresById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await AmphuresService.getAmphuresById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getAmphuresByProvinceId = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await AmphuresService.getAmphuresByProvinceId(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertAmphures = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AmphuresService.insertAmphures(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateAmphuresById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AmphuresService.updateAmphuresById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteAmphuresById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AmphuresService.deleteAmphuresById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
