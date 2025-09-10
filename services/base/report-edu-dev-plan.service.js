// Services/base/position.service.js

const { ReportEduDevPlanModel } = require('../../models');

const Task = function (Task) {
    this.Task = Task.Task
}

Task.getReportEduDevPlanBy = (data, connection) => ReportEduDevPlanModel.getReportEduDevPlanBy(data, connection);

module.exports = Task;
