const { ExportPP3Model } = require('../../models');
const Task = function (task) {
    this.task = task.task
}

Task.getExportPP3By = (data, connection) => ExportPP3Model.getExportPP3By(data, connection);
Task.updateExportPP3StudentStatusBy = (data, connection) => ExportPP3Model.updateExportPP3StudentStatusBy(data, connection);

module.exports = Task;
