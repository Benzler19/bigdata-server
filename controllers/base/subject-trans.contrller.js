// Services/base/subject-trans.Service.js

const { SubjectTransService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getSubjectTransBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await SubjectTransService.getSubjectTransBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getSubjectTransById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await SubjectTransService.getSubjectTransById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertSubjectTrans = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SubjectTransService.insertSubjectTrans(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateSubjectTransById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SubjectTransService.updateSubjectTransById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteSubjectTransById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SubjectTransService.deleteSubjectTransById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
