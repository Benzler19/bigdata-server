// Services/base/building.Service.js

const { GradeService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getGradeBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await GradeService.getGradeBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getGradeStudentClassBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await GradeService.getGradeStudentClassBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getGradeSubjectBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await GradeService.getGradeSubjectBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getGradeById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await GradeService.getGradeById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertGrade = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await GradeService.insertGrade(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});



Task.updateGradeById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await GradeService.updateGradeById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteGradeById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await GradeService.deleteGradeById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
