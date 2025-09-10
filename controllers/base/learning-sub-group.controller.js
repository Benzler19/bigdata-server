// Controllers/base/learningSubGroup.controller.js

const { LearningSubGroupService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}
Task.getLearningSubGroupBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await LearningSubGroupService.getLearningSubGroupBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getLearningSubGroupById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await LearningSubGroupService.getLearningSubGroupById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertLearningSubGroup = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await LearningSubGroupService.insertLearningSubGroup(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateLearningSubGroupById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await LearningSubGroupService.updateLearningSubGroupById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteLearningSubGroupById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await LearningSubGroupService.deleteLearningSubGroupById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
