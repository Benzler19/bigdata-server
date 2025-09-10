// Controllers/base/ConstructionInfo.controller.js

const { ConstructionInfoService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getConstructionInfoBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ConstructionInfoService.getConstructionInfoBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getConstructionInfoById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ConstructionInfoService.getConstructionInfoById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertConstructionInfo = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ConstructionInfoService.insertConstructionInfo(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateConstructionInfoById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ConstructionInfoService.updateConstructionInfoById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteConstructionInfoById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ConstructionInfoService.deleteConstructionInfoById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
