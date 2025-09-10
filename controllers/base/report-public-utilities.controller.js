// Controllers/position.controller.js

const { ReportPublicUtilitiesService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getReportPublicUtilitiesBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportPublicUtilitiesService.getReportPublicUtilitiesBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getReportPublicUtilitiesTotalBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportPublicUtilitiesService.getReportPublicUtilitiesTotalBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getReportPublicUtilitiesAllSchoolBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportPublicUtilitiesService.getReportPublicUtilitiesAllSchoolBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});
module.exports = Task;
