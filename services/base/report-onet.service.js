// services/base/org_pos.service.js

const { ReportOnetModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getReportOnetBy = (data, connection) => ReportOnetModel.getReportOnetBy(data, connection);
Task.getReportOnetAVGBy = (data, connection) => ReportOnetModel.getReportOnetAVGBy(data, connection);

module.exports = Task;
