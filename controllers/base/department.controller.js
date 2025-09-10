// Services/base/building.Service.js

const { DepartmentService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getDepartmentBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await DepartmentService.getDepartmentBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getDepartmentById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await DepartmentService.getDepartmentById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertDepartment = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await DepartmentService.insertDepartment(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateDepartmentById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await DepartmentService.updateDepartmentById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteDepartmentById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await DepartmentService.deleteDepartmentById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
