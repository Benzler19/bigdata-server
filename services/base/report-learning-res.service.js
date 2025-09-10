// Services/base/position.service.js

const { ReportLearningResModel } = require('../../models');

const Task = function (Task) {
    this.Task = Task.Task
}

Task.getReportLearningResBy = (data, connection) => ReportLearningResModel.getReportLearningResBy(data, connection);

module.exports = Task;
