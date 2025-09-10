// Services/base/building.Service.js

const { ReportInsuranceSmsService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getReportInsuranceSmsBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportInsuranceSmsService.getReportInsuranceSmsBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getReportInsuranceSmsById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportInsuranceSmsService.getReportInsuranceSmsById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertReportInsuranceSms = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportInsuranceSmsService.insertReportInsuranceSms(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateReportInsuranceSmsById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportInsuranceSmsService.updateReportInsuranceSmsById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteReportInsuranceSmsById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportInsuranceSmsService.deleteReportInsuranceSmsById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;