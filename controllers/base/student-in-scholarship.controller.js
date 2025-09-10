const { StudentInScholarshipService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getStudentInScholarshipBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await StudentInScholarshipService.getStudentInScholarshipBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getStudentInScholarshipById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await StudentInScholarshipService.getStudentInScholarshipById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertStudentInScholarship = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await StudentInScholarshipService.insertStudentInScholarship(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateStudentInScholarshipById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await StudentInScholarshipService.updateStudentInScholarshipById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteStudentInScholarshipById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await StudentInScholarshipService.deleteStudentInScholarshipById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteAllStudentInScholarshipById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await StudentInScholarshipService.deleteAllStudentInScholarshipById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


module.exports = Task;
