const APP_CONFIG = require("../../configs/app");
const jwt = require("jsonwebtoken");
const { ReportPersonelModel } = require("../../models");

const Task = function (staff) {
    this.staff = staff.staff;
};

Task.getReportPersonelBy = (data, connection) => ReportPersonelModel.getReportPersonelBy(data, connection);
Task.getReportPersonelAmountPersonelBy = (data, connection) => ReportPersonelModel.getReportPersonelAmountPersonelBy(data, connection);
Task.getReportPersonelAmountRetireBy = (data, connection) => ReportPersonelModel.getReportPersonelAmountRetireBy(data, connection);
Task.getReportPersonelAmountMoveBy = (data, connection) => ReportPersonelModel.getReportPersonelAmountMoveBy(data, connection);
Task.getReportPersonelAmountGroupSubjectBy = (data, connection) => ReportPersonelModel.getReportPersonelAmountGroupSubjectBy(data, connection);
Task.getReportPersonelAmountPositionBy = (data, connection) => ReportPersonelModel.getReportPersonelAmountPositionBy(data, connection);

module.exports = Task;
