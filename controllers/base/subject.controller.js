// Services/base/building.Service.js

const { SubjectService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getSubjectBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await SubjectService.getSubjectBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getSubjectById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await SubjectService.getSubjectById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertSubject = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SubjectService.insertSubject(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});
Task.insertUploadSubject = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SubjectService.insertUploadSubject(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateSubjectById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SubjectService.updateSubjectById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteSubjectById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SubjectService.deleteSubjectById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
