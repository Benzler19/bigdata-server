// Services/base/building.Service.js

const { DesirableCharacteristicsService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getDesirableCharacteristicsBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await DesirableCharacteristicsService.getDesirableCharacteristicsBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getDesirableCharacteristicsById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await DesirableCharacteristicsService.getDesirableCharacteristicsById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertDesirableCharacteristics = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await DesirableCharacteristicsService.insertDesirableCharacteristics(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateDesirableCharacteristicsById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await DesirableCharacteristicsService.updateDesirableCharacteristicsById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteDesirableCharacteristicsById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await DesirableCharacteristicsService.deleteDesirableCharacteristicsById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getDesirableCharacteristicsWithBehaviorBy = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await DesirableCharacteristicsService.getDesirableCharacteristicsWithBehaviorBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteDesirableCharacteristicsWithBehavior = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await DesirableCharacteristicsService.deleteDesirableCharacteristicsWithBehavior(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


module.exports = Task;
