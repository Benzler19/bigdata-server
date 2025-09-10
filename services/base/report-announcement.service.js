const APP_CONFIG = require("../../configs/app");
const jwt = require("jsonwebtoken");
const { ReportAnnouncementModel } = require("../../models");

const Task = function (staff) {
    this.staff = staff.staff;
};

Task.getReportAnnouncementYearBy = (data, connection) => ReportAnnouncementModel.getReportAnnouncementYearBy(data, connection);
Task.getReportAnnouncementBy = (data, connection) => ReportAnnouncementModel.getReportAnnouncementBy(data, connection);

module.exports = Task;
