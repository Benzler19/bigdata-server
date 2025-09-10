const { ExportPP7Model } = require('../../models');
const Task = function (task) {
    this.task = task.task
}

Task.getExportPP7By = (data, connection) => ExportPP7Model.getExportPP7By(data, connection);
Task.getGradeStudentPP7By = (data, connection) => ExportPP7Model.getGradeStudentPP7By(data, connection);

module.exports = Task;
