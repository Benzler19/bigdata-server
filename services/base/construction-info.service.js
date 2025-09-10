// services/base/construction_info.service.js

const { ConstructionInfoModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getConstructionInfoBy = (data, connection) => ConstructionInfoModel.getConstructionInfoBy(data, connection);
Task.getConstructionInfoById = (data, connection) => ConstructionInfoModel.getConstructionInfoById(data, connection);
Task.insertConstructionInfo = (data, connection) => ConstructionInfoModel.insertConstructionInfo(data, connection);
Task.updateConstructionInfoById = (data, connection) => ConstructionInfoModel.updateConstructionInfoById(data, connection);
Task.deleteConstructionInfoById = (data, connection) => ConstructionInfoModel.deleteConstructionInfoById(data, connection);

module.exports = Task;
