// Services/base/building.Service.js

const { EducationService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getEducationBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await EducationService.getEducationBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getEducationById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await EducationService.getEducationById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertEducation = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await EducationService.insertEducation(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateEducationById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await EducationService.updateEducationById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteEducationById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await EducationService.deleteEducationById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
