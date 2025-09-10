const APP_CONFIG = require("../../configs/app");
const jwt = require("jsonwebtoken");
const { ReportTempleModel } = require("../../models");

const Task = function (staff) {
    this.staff = staff.staff;
};

Task.getReportTempleBy = (data, connection) => ReportTempleModel.getReportTempleBy(data, connection);

module.exports = Task;
