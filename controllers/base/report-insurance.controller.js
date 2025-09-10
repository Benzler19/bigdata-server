// Services/base/building.Service.js

const { ReportInsuranceService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getReportInsuranceBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportInsuranceService.getReportInsuranceBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getReportInsuranceById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportInsuranceService.getReportInsuranceById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertReportInsurance = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportInsuranceService.insertReportInsurance(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateReportInsuranceById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportInsuranceService.updateReportInsuranceById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteReportInsuranceById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportInsuranceService.deleteReportInsuranceById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getReportInsuranceAllBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportInsuranceService.getReportInsuranceAllBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;