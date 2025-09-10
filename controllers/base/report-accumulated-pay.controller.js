// Services/base/building.Service.js

const { ReportAccumulatedPayService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getReportAccumulatedPayBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportAccumulatedPayService.getReportAccumulatedPayBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getReportAccumulatedPayYear = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportAccumulatedPayService.getReportAccumulatedPayYear(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});
module.exports = Task;