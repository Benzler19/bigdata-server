// Services/base/building.Service.js

const { GeographiesService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getGeographiesBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await GeographiesService.getGeographiesBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getGeographiesById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await GeographiesService.getGeographiesById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertGeographies = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await GeographiesService.insertGeographies(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateGeographiesById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await GeographiesService.updateGeographiesById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteGeographiesById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await GeographiesService.deleteGeographiesById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
