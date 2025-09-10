const APP_CONFIG = require("../../configs/app");
const jwt = require("jsonwebtoken");
const { ReportGraduateModel } = require("../../models");

const Task = function (staff) {
    this.staff = staff.staff;
};

Task.getReportGraduateBy = (data, connection) => ReportGraduateModel.getReportGraduateBy(data, connection);

module.exports = Task;
