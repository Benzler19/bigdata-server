// services/base/org_pos.service.js

const { ParcelModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getAmountAssetBy = (data, connection) => ParcelModel.getAmountAssetBy(data, connection);
Task.getAssetSchoolById = (data, connection) => ParcelModel.getAssetSchoolById(data, connection);
Task.getAssetSchoolYear = (data, connection) => ParcelModel.getAssetSchoolYear(data, connection);
Task.getAssetSchoolByYear = (data, connection) => ParcelModel.getAssetSchoolByYear(data, connection);
Task.getAsset = (data, connection) => ParcelModel.getAsset(data, connection);

module.exports = Task;
