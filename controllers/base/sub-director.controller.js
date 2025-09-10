// Controllers/title.controller.js

const { SubDirectorService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getSubDirectorBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await SubDirectorService.getSubDirectorBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getSubDirectorByAcademicYear = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await SubDirectorService.getSubDirectorByAcademicYear(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertSubDirector = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SubDirectorService.insertSubDirector(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateSubDirectorById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SubDirectorService.updateSubDirectorById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteSubDirectorById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SubDirectorService.deleteSubDirectorById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
