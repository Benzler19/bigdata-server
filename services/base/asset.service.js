// services/base/building.service.js
const { AssetModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getAssetBy = (data, connection) => AssetModel.getAssetBy(data, connection);
Task.getAssetById = (data, connection) => AssetModel.getAssetById(data, connection);
Task.insertAsset = (data, connection) => AssetModel.insertAsset(data, connection);
Task.updateAssetById = (data, connection) => AssetModel.updateAssetById(data, connection);
Task.deleteAssetById = (data, connection) => AssetModel.deleteAssetById(data, connection);

module.exports = Task;
