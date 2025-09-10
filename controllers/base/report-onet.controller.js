// Services/base/building.Service.js

const { ReportOnetService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getReportOnetBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportOnetService.getReportOnetBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getReportOnetAVGBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportOnetService.getReportOnetAVGBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;