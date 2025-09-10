const APP_CONFIG = require("../../configs/app");
const jwt = require("jsonwebtoken");
const { ReportPerformanceModel } = require("../../models");

const Task = function (staff) {
    this.staff = staff.staff;
};

Task.getReportPerformanceBy = (data, connection) => ReportPerformanceModel.getReportPerformanceBy(data, connection);

// Task.getReportBuildingYear = (data, connection) => ReportPerformanceModel.getReportBuildingYear(data, connection);

module.exports = Task;
