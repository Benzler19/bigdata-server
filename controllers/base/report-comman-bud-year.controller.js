// Services/base/building.Service.js

const { ReportCommanBudYearService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getReportCommanBudYearBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportCommanBudYearService.getReportCommanBudYearBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;