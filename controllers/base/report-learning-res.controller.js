// Controllers/position.controller.js

const { ReportLearningResService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getReportLearningResBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ReportLearningResService.getReportLearningResBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
