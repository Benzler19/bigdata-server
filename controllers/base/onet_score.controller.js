// Controllers/base/learningSubGroup.controller.js

const { OnetScoreService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}
Task.getOnetScoreBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await OnetScoreService.getOnetScoreBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getOnetScoreById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await OnetScoreService.getOnetScoreId(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertOnetScore = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await OnetScoreService.insertOnetScore(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateOnetScoreId = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await OnetScoreService.updateOnetScoreId(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteOnetScoreId = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await OnetScoreService.deleteOnetScoreId(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getOnetScoreStudentBy = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await OnetScoreService.getOnetScoreStudentBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
