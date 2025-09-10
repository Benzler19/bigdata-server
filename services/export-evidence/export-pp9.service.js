const { ExportPP9Model } = require('../../models');
const Task = function (task) {
    this.task = task.task
}

Task.getExportPP9By = (data, connection) => ExportPP9Model.getExportPP9By(data, connection);

module.exports = Task;
