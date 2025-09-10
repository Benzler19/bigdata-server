// Services/base/position.service.js

const { ReportStudentNeedHelpModel } = require('../../models');

const Task = function (Task) {
    this.Task = Task.Task
}

Task.getReportStudentNeedHelpBy = (data, connection) => ReportStudentNeedHelpModel.getReportStudentNeedHelpBy(data, connection);

module.exports = Task;
