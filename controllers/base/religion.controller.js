// Services/base/building.Service.js

const { ReligionService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getReligionBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReligionService.getReligionBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getReligionById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReligionService.getReligionById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertReligion = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ReligionService.insertReligion(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateReligionById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ReligionService.updateReligionById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteReligionById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ReligionService.deleteReligionById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
