// Services/base/position.service.js

const { ReportPublicUtilitiesModel } = require('../../models');

const Task = function (Task) {
    this.Task = Task.Task
}

Task.getReportPublicUtilitiesBy = (data, connection) => ReportPublicUtilitiesModel.getReportPublicUtilitiesBy(data, connection);
Task.getReportPublicUtilitiesTotalBy = (data, connection) => ReportPublicUtilitiesModel.getReportPublicUtilitiesTotalBy(data, connection);
Task.getReportPublicUtilitiesAllSchoolBy = (data, connection) => ReportPublicUtilitiesModel.getReportPublicUtilitiesAllSchoolBy(data, connection);

module.exports = Task;
