const APP_CONFIG = require("../../configs/app");
const jwt = require("jsonwebtoken");
const { ReportStudentlModel } = require("../../models");

const Task = function (staff) {
    this.staff = staff.staff;
};

Task.getReportStudentlBy = (data, connection) => ReportStudentlModel.getReportStudentlBy(data, connection);
Task.getReportStudentAmountBy = (data, connection) => ReportStudentlModel.getReportStudentAmountBy(data, connection);
Task.getReportStudentTalenBy = (data, connection) => ReportStudentlModel.getReportStudentTalenBy(data, connection);
Task.getReportStudentDefectivenessBy = (data, connection) => ReportStudentlModel.getReportStudentDefectivenessBy(data, connection);
Task.getReportStudentScholarshipBy = (data, connection) => ReportStudentlModel.getReportStudentScholarshipBy(data, connection);
Task.getReportStudentAwardBy = (data, connection) => ReportStudentlModel.getReportStudentAwardBy(data, connection);

module.exports = Task;
