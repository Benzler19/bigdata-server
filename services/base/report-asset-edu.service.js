// Services/base/position.service.js

const { ReportAssetEduModel } = require('../../models');

const Task = function (Task) {
    this.Task = Task.Task
}

Task.getReportAssetEduBy = (data, connection) => ReportAssetEduModel.getReportAssetEduBy(data, connection);

module.exports = Task;
