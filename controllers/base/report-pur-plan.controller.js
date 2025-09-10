// Controllers/position.controller.js

const { ReportPurPlanService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getReportPurPlanBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportPurPlanService.getReportPurPlanBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
