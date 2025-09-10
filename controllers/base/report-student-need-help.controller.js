// Controllers/position.controller.js

const { ReportStudentNeedHelpService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getReportStudentNeedHelpBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportStudentNeedHelpService.getReportStudentNeedHelpBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
