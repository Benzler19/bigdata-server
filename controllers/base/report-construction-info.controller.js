// Services/base/building.Service.js

const { ReportConstructionInfoService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getReportConstructionInfoBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportConstructionInfoService.getReportConstructionInfoBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getReportConstructionInfoYear = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportConstructionInfoService.getReportConstructionInfoYear(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;