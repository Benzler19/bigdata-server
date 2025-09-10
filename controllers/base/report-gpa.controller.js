// Controllers/position.controller.js

const { ReportGpaService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getReportGpaBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportGpaService.getReportGpaBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getReportGpaChartBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportGpaService.getReportGpaChartBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
