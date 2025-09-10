// Controllers/title.controller.js

const { TitleService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getTitleBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await TitleService.getTitleBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getTitleById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await TitleService.getTitleById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertTitle = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TitleService.insertTitle(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateTitleById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TitleService.updateTitleById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteTitleById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TitleService.deleteTitleById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
