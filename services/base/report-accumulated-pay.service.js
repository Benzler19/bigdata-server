const APP_CONFIG = require("../../configs/app");
const jwt = require("jsonwebtoken");
const { ReportAccumulatedPayModel } = require("../../models");

const Task = function (staff) {
    this.staff = staff.staff;
};

Task.getReportAccumulatedPayBy = (data, connection) => ReportAccumulatedPayModel.getReportAccumulatedPayBy(data, connection);
Task.getReportAccumulatedPayYear = (data, connection) => ReportAccumulatedPayModel.getReportAccumulatedPayYear(data, connection);


module.exports = Task;
