const APP_CONFIG = require("../../configs/app");
const jwt = require("jsonwebtoken");
const { ReportProcurementPlanModel } = require("../../models");

const Task = function (staff) {
    this.staff = staff.staff;
};

Task.getReporProcurementPlanBy = (data, connection) => ReportProcurementPlanModel.getReporProcurementPlanBy(data, connection);

Task.getReportProcurementPlanYear = (data, connection) => ReportProcurementPlanModel.getReportProcurementPlanYear(data, connection);

module.exports = Task;
