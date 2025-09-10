const { DayOfWeekService } = require('../../services');

const Task = function (task) {

    this.task = task.task;
}

Task.getDayOfWeekBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await DayOfWeekService.getDayOfWeekBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getDayOfWeekById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await DayOfWeekService.getDayOfWeekById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertDayOfWeek = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await DayOfWeekService.insertDayOfWeek(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateDayOfWeekById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await DayOfWeekService.updateDayOfWeekById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteDayOfWeekById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await DayOfWeekService.deleteDayOfWeekById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
