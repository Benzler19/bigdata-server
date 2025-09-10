// Services/base/building.Service.js

const { TypeOfAdmissionService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getTypeOfAdmissionBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await TypeOfAdmissionService.getTypeOfAdmissionBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getTypeOfAdmissionById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await TypeOfAdmissionService.getTypeOfAdmissionById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertTypeOfAdmission = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TypeOfAdmissionService.insertTypeOfAdmission(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateTypeOfAdmissionById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TypeOfAdmissionService.updateTypeOfAdmissionById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteTypeOfAdmissionById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TypeOfAdmissionService.deleteTypeOfAdmissionById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
