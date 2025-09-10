// Services/base/building.Service.js

const { ReportTalenService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getReportTalenBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportTalenService.getReportTalenBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;