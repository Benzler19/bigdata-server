const APP_CONFIG = require("../../configs/app");
const jwt = require("jsonwebtoken");
const { ReportGpaModel } = require("../../models");

const Task = function (staff) {
    this.staff = staff.staff;
};

Task.getReportGpaBy = (data, connection) => ReportGpaModel.getReportGpaBy(data, connection);
Task.getReportGpaChartBy = (data, connection) => ReportGpaModel.getReportGpaChartBy(data, connection);

module.exports = Task;
