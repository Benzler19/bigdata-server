// Controllers/position.controller.js

const { PublicUtilitiesService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getPublicUtilitiesBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await PublicUtilitiesService.getPublicUtilitiesBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getPublicUtilitiesById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await PublicUtilitiesService.getPublicUtilitiesById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertPublicUtilities = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await PublicUtilitiesService.insertPublicUtilities(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updatePublicUtilitiesById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await PublicUtilitiesService.updatePublicUtilitiesById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deletePublicUtilitiesById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await PublicUtilitiesService.deletePublicUtilitiesById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
