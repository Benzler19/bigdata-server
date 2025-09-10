// services/base/building.service.js
const { BoardInfoModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getBoardInfoBy = (data, connection) => BoardInfoModel.getBoardInfoBy(data, connection);
Task.getBoardInfoById = (data, connection) => BoardInfoModel.getBoardInfoById(data, connection);
Task.insertBoardInfo = (data, connection) => BoardInfoModel.insertBoardInfo(data, connection);
Task.updateBoardInfoById = (data, connection) => BoardInfoModel.updateBoardInfoById(data, connection);
Task.deleteBoardInfoById = (data, connection) => BoardInfoModel.deleteBoardInfoById(data, connection);

module.exports = Task;
