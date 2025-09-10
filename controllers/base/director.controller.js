// Controllers/title.controller.js

const { DirectorService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getDirectorBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await DirectorService.getDirectorBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getDirectorByAcademicYear = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await DirectorService.getDirectorByAcademicYear(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.insertDirector = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await DirectorService.insertDirector(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateDirectorById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await DirectorService.updateDirectorById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteDirectorById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await DirectorService.deleteDirectorById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
