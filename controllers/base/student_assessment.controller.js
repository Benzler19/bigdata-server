// Controllers/base/learningSubGroup.controller.js

const { StudentAssessmentService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}
Task.getStudentAssessmentBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await StudentAssessmentService.getStudentAssessmentBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getStudentAssessmentId = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await StudentAssessmentService.getStudentAssessmentId(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertStudentAssessment = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await StudentAssessmentService.insertStudentAssessment(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateStudentAssessmentId = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await StudentAssessmentService.updateStudentAssessmentId(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteStudentAssessmentId = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await StudentAssessmentService.deleteStudentAssessmentId(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getStudentAssessmentStudentBy = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await StudentAssessmentService.getStudentAssessmentStudentBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
