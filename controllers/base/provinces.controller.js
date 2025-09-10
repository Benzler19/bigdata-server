// Services/base/building.Service.js

const { ProvinceService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getProvincesBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ProvinceService.getProvincesBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getProvincesById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ProvinceService.getProvincesById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertProvinces = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ProvinceService.insertProvinces(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateProvincesById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ProvinceService.updateProvincesById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteProvincesById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ProvinceService.deleteProvincesById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
