const { BehaviorService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getBehaviorBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BehaviorService.getBehaviorBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getBehaviorById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BehaviorService.getBehaviorById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertBehavior = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await BehaviorService.insertBehavior(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateBehaviorById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await BehaviorService.updateBehaviorById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteBehaviorById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await BehaviorService.deleteBehaviorById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
