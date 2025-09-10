const { ExportPP6Model } = require('../../models');
const Task = function (task) {
    this.task = task.task
}

Task.getExportPP6By = (data, connection) => ExportPP6Model.getExportPP6By(data, connection);
Task.getExportPP6SubjectBy = (data, connection) => ExportPP6Model.getExportPP6SubjectBy(data, connection);
Task.getExportPP6ClassRoomSubjectBy = (data, connection) => ExportPP6Model.getExportPP6ClassRoomSubjectBy(data, connection);
Task.getExportPP6PeriodType2 = (data, connection) => ExportPP6Model.getExportPP6PeriodType2(data, connection);

module.exports = Task;
