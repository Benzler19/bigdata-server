// Controllers/position.controller.js

const { ReportEduDevPlanService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getReportEduDevPlanBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportEduDevPlanService.getReportEduDevPlanBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
