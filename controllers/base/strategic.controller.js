const { StrategicService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getStrategicBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await StrategicService.getStrategicBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getStrategicById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await StrategicService.getStrategicById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertStrategic = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await StrategicService.insertStrategic(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateStrategicById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await StrategicService.updateStrategicById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteStrategicById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await StrategicService.deleteStrategicById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
