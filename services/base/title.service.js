// Services/base/title.service.js

const { TitleModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getTitleBy = (data, connection) => TitleModel.getTitleBy(data, connection);
Task.getTitleById = (data, connection) => TitleModel.getTitleById(data, connection);
Task.insertTitle = (data, connection) => TitleModel.insertTitle(data, connection);
Task.updateTitleById = (data, connection) => TitleModel.updateTitleById(data, connection);
Task.deleteTitleById = (data, connection) => TitleModel.deleteTitleById(data, connection);

module.exports = Task;
