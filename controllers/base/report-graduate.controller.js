// Services/base/building.Service.js

const { ReportGraduateService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getReportGraduateBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportGraduateService.getReportGraduateBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;