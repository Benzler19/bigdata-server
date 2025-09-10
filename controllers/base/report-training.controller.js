// Services/base/building.Service.js

const { ReportTrainningService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getReportTrainningBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportTrainningService.getReportTrainningBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getReportTrainningYear = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportTrainningService.getReportTrainningYear(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});
module.exports = Task;