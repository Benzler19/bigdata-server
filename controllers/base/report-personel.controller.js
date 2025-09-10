// Services/base/building.Service.js

const { ReportPersonalService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getReportPersonelBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportPersonalService.getReportPersonelBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getReportPersonelAmountPersonelBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportPersonalService.getReportPersonelAmountPersonelBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getReportPersonelAmountRetireBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportPersonalService.getReportPersonelAmountRetireBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getReportPersonelAmountMoveBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportPersonalService.getReportPersonelAmountMoveBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getReportPersonelAmountGroupSubjectBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportPersonalService.getReportPersonelAmountGroupSubjectBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getReportPersonelAmountPositionBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportPersonalService.getReportPersonelAmountPositionBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});



module.exports = Task;