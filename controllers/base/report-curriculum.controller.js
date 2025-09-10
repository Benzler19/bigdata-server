// Controllers/position.controller.js

const { ReportCurriculumService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getReportCurriculumBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportCurriculumService.getReportCurriculumBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getReportCurriculumAllBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportCurriculumService.getReportCurriculumAllBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});
module.exports = Task;
