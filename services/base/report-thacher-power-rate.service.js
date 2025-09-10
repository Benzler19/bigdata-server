// Services/base/position.service.js

const { ReportThacherPowerRateModel } = require('../../models');

const Task = function (Task) {
    this.Task = Task.Task
}

Task.getReportThacherPowerRateBy = (data, connection) => ReportThacherPowerRateModel.getReportThacherPowerRateBy(data, connection);

module.exports = Task;
