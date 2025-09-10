const { ClassTimeService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getClassTimeBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ClassTimeService.getClassTimeBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getAdminClassTimeBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ClassTimeService.getAdminClassTimeBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getClassTimeById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ClassTimeService.getClassTimeById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertClassTime = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ClassTimeService.insertClassTime(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateClassTimeById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ClassTimeService.updateClassTimeById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteClassTimeById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ClassTimeService.deleteClassTimeById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
