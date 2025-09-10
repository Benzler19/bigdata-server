const { AwardService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getAwardBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await AwardService.getAwardBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getAwardById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await AwardService.getAwardById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertAward = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AwardService.insertAward(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateAwardById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AwardService.updateAwardById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteAwardById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AwardService.deleteAwardById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertStudentInAwardSet = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AwardService.insertStudentInAwardSet(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteStudentInAwardAllById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AwardService.deleteStudentInAwardAllById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateStudentInAwardById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AwardService.updateStudentInAwardById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
