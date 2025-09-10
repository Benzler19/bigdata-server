const { ScholarshipService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getScholarshipBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ScholarshipService.getScholarshipBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getScholarshipById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ScholarshipService.getScholarshipById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertScholarship = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ScholarshipService.insertScholarship(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateScholarshipById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ScholarshipService.updateScholarshipById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteScholarshipById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ScholarshipService.deleteScholarshipById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertStudentInScholarship = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ScholarshipService.insertStudentInScholarship(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateStudentInScholarshipById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ScholarshipService.updateStudentInScholarshipById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteStudentInScholarshipAllById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ScholarshipService.deleteStudentInScholarshipAllById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
