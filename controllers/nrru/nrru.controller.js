const { NrruService, } = require('../../services')

const Task = function (task) {
    this.task = task.task
}
Task.getStudentNrruBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await NrruService.getStudentNrruBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getStaffNrruBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await NrruService.getStaffNrruBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getUserNrruBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await NrruService.getUserNrruBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task