const APP_CONFIG = require("../../configs/app");
const jwt = require("jsonwebtoken");
const { ReportScheduleModel } = require("../../models");

const Task = function (staff) {
    this.staff = staff.staff;
};

Task.getReportSchedulelBy = (data, connection) => ReportScheduleModel.getReportSchedulelBy(data, connection);
Task.getReportSchedulelClassRoomBy = (data, connection) => ReportScheduleModel.getReportSchedulelClassRoomBy(data, connection);

module.exports = Task;
