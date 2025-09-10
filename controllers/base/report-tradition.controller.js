// Services/base/building.Service.js

const { ReportTraditionService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getReportTraditionYearBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportTraditionService.getReportTraditionYearBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});
// Task.getReportTraditionMonthBy = (req, res) => req.useConnection(async (connection, success, error) => {
//     try {
//         const result = await ReportTraditionService.getReportTraditionMonthBy(req.body, connection);
//         success(result);
//     } catch (err) {
//         error(err);
//     }
// });
Task.getReportTraditionBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportTraditionService.getReportTraditionBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


module.exports = Task;