// Services/base/position.service.js

const { ReportSchoolBugetModel } = require('../../models');

const Task = function (Task) {
    this.Task = Task.Task
}

Task.getReportSchoolBugetBy = (data, connection) => ReportSchoolBugetModel.getReportSchoolBugetBy(data, connection);

module.exports = Task;
