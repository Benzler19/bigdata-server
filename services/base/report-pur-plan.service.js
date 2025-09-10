// Services/base/position.service.js

const { ReportPurPlanModel } = require('../../models');

const Task = function (Task) {
    this.Task = Task.Task
}

Task.getReportPurPlanBy = (data, connection) => ReportPurPlanModel.getReportPurPlanBy(data, connection);

module.exports = Task;
