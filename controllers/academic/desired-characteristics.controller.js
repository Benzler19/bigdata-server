// Controllers/base/curriculum.controller.js

const { DesiredCharacteristicsService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getDesiredCharacteristicsBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await DesiredCharacteristicsService.getDesiredCharacteristicsBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getDesiredCharacteristicsById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await DesiredCharacteristicsService.getDesiredCharacteristicsById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertDesiredCharacteristics = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await DesiredCharacteristicsService.insertDesiredCharacteristics(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateDesiredCharacteristicsById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await DesiredCharacteristicsService.updateDesiredCharacteristicsById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteDesiredCharacteristicsById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await DesiredCharacteristicsService.deleteDesiredCharacteristicsById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
