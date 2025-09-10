// Services/base/building.Service.js

const { ReportSchoolBudgetService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getReportSchoolBugetBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportSchoolBudgetService.getReportSchoolBugetBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});



module.exports = Task;