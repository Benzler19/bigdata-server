const { ExportPP5Model } = require('../../models');
const Task = function (task) {
    this.task = task.task
}

Task.getExportPP5By = (data, connection) => ExportPP5Model.getExportPP5By(data, connection);
Task.getCheckTimeSubjectPP5By = (data, connection) => ExportPP5Model.getCheckTimeSubjectPP5By(data, connection);
Task.getCheckTimeSummaryPP5By = (data, connection) => ExportPP5Model.getCheckTimeSummaryPP5By(data, connection);

module.exports = Task;
