// Services/base/subject-trans.Service.js

const { StudentInAwardService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getStudentInAwardBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await StudentInAwardService.getStudentInAwardBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getStudentInAwardById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await StudentInAwardService.getStudentInAwardById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertStudentInAward = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await StudentInAwardService.insertStudentInAward(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateStudentInAwardById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await StudentInAwardService.updateStudentInAwardById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteStudentInAwardById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await StudentInAwardService.deleteStudentInAwardById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
