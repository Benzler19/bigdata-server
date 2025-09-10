const { ExportPP4Model } = require('../../models');
const Task = function (task) {
    this.task = task.task
}

Task.getExportPP4By = (data, connection) => ExportPP4Model.getExportPP4By(data, connection);

module.exports = Task;
