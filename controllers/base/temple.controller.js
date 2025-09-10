// Services/base/building.Service.js

const { TempleService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getTempleBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await TempleService.getTempleBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getTempleById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await TempleService.getTempleById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertTemple = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TempleService.insertTemple(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateTempleById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TempleService.updateTempleById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteTempleById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TempleService.deleteTempleById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertTempleWithDistrict = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TempleService.insertTempleWithDistrict(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateTempleWithDistrict = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TempleService.updateTempleWithDistrict(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
