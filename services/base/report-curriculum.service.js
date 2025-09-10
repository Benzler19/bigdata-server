// Services/base/position.service.js

const { ReportCurriculumModel } = require('../../models');

const Task = function (Task) {
    this.Task = Task.Task
}

Task.getReportCurriculumBy = (data, connection) => ReportCurriculumModel.getReportCurriculumBy(data, connection);
Task.getReportCurriculumAllBy = (data, connection) => ReportCurriculumModel.getReportCurriculumAllBy(data, connection);

module.exports = Task;
