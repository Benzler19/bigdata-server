const APP_CONFIG = require("../../configs/app");
const jwt = require("jsonwebtoken");
const { ReportCommanBudYearModel } = require("../../models");

const Task = function (staff) {
    this.staff = staff.staff;
};

Task.getReportCommanBudYearBy = (data, connection) => ReportCommanBudYearModel.getReportCommanBudYearBy(data, connection);


module.exports = Task;
