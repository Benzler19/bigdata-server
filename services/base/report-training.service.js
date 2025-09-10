// services/base/building.service.js
const { ReportTrainningModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getReportTrainningBy = (data, connection) => ReportTrainningModel.getReportTrainningBy(data, connection);
Task.getReportTrainningYear = (data, connection) => ReportTrainningModel.getReportTrainningYear(data, connection);

module.exports = Task;