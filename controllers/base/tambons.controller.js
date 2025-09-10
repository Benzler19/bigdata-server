// Services/base/building.Service.js

const { TambonsService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getTambonsBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await TambonsService.getTambonsBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getTambonsById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await TambonsService.getTambonsById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getTambonsByIdAmphures = (req, res) => req.useConnection(async (connection, success, error) => {
    
    try {
        const result = await TambonsService.getTambonsByIdAmphures(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.insertTambons = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TambonsService.insertTambons(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateTambonsById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TambonsService.updateTambonsById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteTambonsById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TambonsService.deleteTambonsById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
