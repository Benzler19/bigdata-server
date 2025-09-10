const { SemesterService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getSemesterBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await SemesterService.getSemesterBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getSemesterById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await SemesterService.getSemesterById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertSemester = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SemesterService.insertSemester(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateSemesterById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SemesterService.updateSemesterById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteSemesterById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SemesterService.deleteSemesterById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
