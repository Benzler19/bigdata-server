const APP_CONFIG = require("../../configs/app");
const jwt = require("jsonwebtoken");
const { ReportTraditionModel } = require("../../models");

const Task = function (staff) {
    this.staff = staff.staff;
};

Task.getReportTraditionYearBy = (data, connection) => ReportTraditionModel.getReportTraditionYearBy(data, connection);
// Task.getReportTraditionMonthBy = (data, connection) => ReportTraditionModel.getReportTraditionMonthBy(data, connection);
Task.getReportTraditionBy = (data, connection) => ReportTraditionModel.getReportTraditionBy(data, connection);

module.exports = Task;
