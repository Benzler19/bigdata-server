// Services/base/building.Service.js

const { BoardInfoService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getBoardInfoBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BoardInfoService.getBoardInfoBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getBoardInfoById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BoardInfoService.getBoardInfoById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertBoardInfo = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await BoardInfoService.insertBoardInfo(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateBoardInfoById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await BoardInfoService.updateBoardInfoById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteBoardInfoById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await BoardInfoService.deleteBoardInfoById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
