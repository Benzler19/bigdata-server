// Controllers/base/assessment.controller.js

const { AssessmentService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getAssessmentBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await AssessmentService.getAssessmentBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getAssessmentById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await AssessmentService.getAssessmentById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertAssessment = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AssessmentService.insertAssessment(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateAssessmentById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AssessmentService.updateAssessmentById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteAssessmentById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AssessmentService.deleteAssessmentById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
