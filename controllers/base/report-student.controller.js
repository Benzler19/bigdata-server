// Services/base/building.Service.js

const { ReportStudentService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getReportStudentlBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportStudentService.getReportStudentlBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getReportStudentAmountBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportStudentService.getReportStudentAmountBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getReportStudentTalenBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportStudentService.getReportStudentTalenBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getReportStudentDefectivenessBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportStudentService.getReportStudentDefectivenessBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getReportStudentScholarshipBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportStudentService.getReportStudentScholarshipBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getReportStudentAwardBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportStudentService.getReportStudentAwardBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


module.exports = Task;