// Controllers/position.controller.js

const { ReportAssetEduService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getReportAssetEduBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportAssetEduService.getReportAssetEduBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
