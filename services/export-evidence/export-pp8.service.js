const { ExportPP8Model } = require('../../models');
const Task = function (task) {
    this.task = task.task
}

Task.getExportPP8By = (data, connection) => ExportPP8Model.getExportPP8By(data, connection);

module.exports = Task;
