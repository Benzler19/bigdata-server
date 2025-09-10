// Services/base/building.Service.js

const { ActivityService } = require('../../services');
const middlewares = require('../../shared/tools/schoolUUIDHelper');
const Task = function (task) {
    
    this.task = task.task;
}

Task.getActivityBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ActivityService.getActivityBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getActivityById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ActivityService.getActivityById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertActivity = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ActivityService.insertActivity(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateActivityById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ActivityService.updateActivityById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteActivityById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ActivityService.deleteActivityById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
