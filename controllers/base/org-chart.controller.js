// Controllers/base/org_chart.controller.js

const { OrgChartService } = require('../../services');

const Task = function (task) {

    this.task = task.task;
}

Task.getOrgChartBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await OrgChartService.getOrgChartBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getOrgChartById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await OrgChartService.getOrgChartById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertOrgChart = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await OrgChartService.insertOrgChart(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateOrgChartById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await OrgChartService.updateOrgChartById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteOrgChartById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await OrgChartService.deleteOrgChartById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
