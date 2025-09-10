// services/base/building.service.js
const { ReportInsuranceSmsModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getReportInsuranceSmsBy = (data, connection) => ReportInsuranceSmsModel.getReportInsuranceSmsBy(data, connection);
Task.getReportInsuranceSmsById = (data, connection) => ReportInsuranceSmsModel.getReportInsuranceSmsById(data, connection);
Task.insertReportInsuranceSms = (data, connection) => ReportInsuranceSmsModel.insertReportInsuranceSms(data, connection);
Task.updateReportInsuranceSmsById = (data, connection) => ReportInsuranceSmsModel.updateReportInsuranceSmsById(data, connection);
Task.deleteReportInsuranceSmsById = (data, connection) => ReportInsuranceSmsModel.deleteReportInsuranceSmsById(data, connection);

module.exports = Task;
