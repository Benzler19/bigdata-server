const { ExportPP2Model } = require('../../models');
const Task = function (task) {
    this.task = task.task
}

Task.getExportPP2By = (data, connection) => ExportPP2Model.getExportPP2By(data, connection);

module.exports = Task;
