// Services/base/building.Service.js

const { ReportProcurementPlanService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getReporProcurementPlanBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportProcurementPlanService.getReporProcurementPlanBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getReportProcurementPlanYear = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportProcurementPlanService.getReportProcurementPlanYear(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;