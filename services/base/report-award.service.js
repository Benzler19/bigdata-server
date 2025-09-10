const APP_CONFIG = require("../../configs/app");
const jwt = require("jsonwebtoken");
const { ReportAwardModel } = require("../../models");

const Task = function (staff) {
    this.staff = staff.staff;
};

Task.getReportAwardBy = (data, connection) => ReportAwardModel.getReportAwardBy(data, connection);
Task.getReportEventBy = (data, connection) => ReportAwardModel.getReportEventBy(data, connection);
Task.getReportAwardBureauBy = (data, connection) => ReportAwardModel.getReportAwardBureauBy(data, connection);
Task.getReportAwardBureauAndSchoolBy = (data, connection) => ReportAwardModel.getReportAwardBureauAndSchoolBy(data, connection);

module.exports = Task;
