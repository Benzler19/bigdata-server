// Services/base/building.Service.js

const { ReportPerformanceService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getReportPerformanceBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportPerformanceService.getReportPerformanceBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;