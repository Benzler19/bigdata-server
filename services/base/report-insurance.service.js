// services/base/building.service.js
const { ReportInsuranceModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getReportInsuranceBy = (data, connection) => ReportInsuranceModel.getReportInsuranceBy(data, connection);
Task.getReportInsuranceById = (data, connection) => ReportInsuranceModel.getReportInsuranceById(data, connection);
Task.insertReportInsurance = (data, connection) => ReportInsuranceModel.insertReportInsurance(data, connection);
Task.updateReportInsuranceById = (data, connection) => ReportInsuranceModel.updateReportInsuranceById(data, connection);
Task.deleteReportInsuranceById = (data, connection) => ReportInsuranceModel.deleteReportInsuranceById(data, connection);
Task.getReportInsuranceAllBy = (data, connection) => ReportInsuranceModel.getReportInsuranceAllBy(data, connection);

module.exports = Task;
