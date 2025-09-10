const APP_CONFIG = require("../../configs/app");
const jwt = require("jsonwebtoken");
const { ReportConstructionInfoModel } = require("../../models");

const Task = function (staff) {
    this.staff = staff.staff;
};

Task.getReportConstructionInfoBy = (data, connection) => ReportConstructionInfoModel.getReportConstructionInfoBy(data, connection);

Task.getReportConstructionInfoYear = (data, connection) => ReportConstructionInfoModel.getReportConstructionInfoYear(data, connection);

module.exports = Task;
