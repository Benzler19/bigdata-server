// Services/base/building.Service.js

const { ReportAwardService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getReportAwardBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportAwardService.getReportAwardBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getReportEventBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportAwardService.getReportEventBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getReportAwardBureauBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportAwardService.getReportAwardBureauBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getReportAwardBureauAndSchoolBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportAwardService.getReportAwardBureauAndSchoolBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;