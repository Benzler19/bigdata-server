// Services/base/building.Service.js

const { LearningResService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getLearningResBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await LearningResService.getLearningResBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getLearningResById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await LearningResService.getLearningResById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertLearningRes = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await LearningResService.insertLearningRes(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateLearningResById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await LearningResService.updateLearningResById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteLearningResById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await LearningResService.deleteLearningResById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
