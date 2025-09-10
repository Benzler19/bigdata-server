// Services/base/building.Service.js

const { ReportTempleService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getReportTempleBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportTempleService.getReportTempleBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;