// Services/base/building.Service.js

const { InsigniaService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getInsigniaBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await InsigniaService.getInsigniaBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getInsigniaById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await InsigniaService.getInsigniaById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertInsignia = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await InsigniaService.insertInsignia(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateInsigniaById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await InsigniaService.updateInsigniaById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteInsigniaById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await InsigniaService.deleteInsigniaById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
