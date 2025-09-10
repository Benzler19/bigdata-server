// Controllers/position.controller.js

const { ReportThacherPowerRateService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getReportThacherPowerRateBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportThacherPowerRateService.getReportThacherPowerRateBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
