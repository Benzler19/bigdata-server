const APP_CONFIG = require("../../configs/app");
const jwt = require("jsonwebtoken");
const { ReportTalenModel } = require("../../models");
const Task = function (task) {
    this.task = task.task
}

Task.getReportTalenBy = (data, connection) => ReportTalenModel.getReportTalenBy(data, connection);

module.exports = Task;
