// Services/base/building.Service.js

const { ReportAnnouncementService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getReportAnnouncementYearBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportAnnouncementService.getReportAnnouncementYearBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getReportAnnouncementBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportAnnouncementService.getReportAnnouncementBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;