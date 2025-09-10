// Services/base/building.Service.js

const { ReportScheduleService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getReportSchedulelBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportScheduleService.getReportSchedulelBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getReportSchedulelClassRoomBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportScheduleService.getReportSchedulelClassRoomBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


module.exports = Task;