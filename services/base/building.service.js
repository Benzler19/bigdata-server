// services/base/building.service.js

const { BuildingModel } = require('../../models');

const Task = function (task) {
    this.task = task.task;
};

Task.getBuildingBy = (data, connection) => BuildingModel.getBuildingBy(data, connection);
Task.getBuildingById = (data, connection) => BuildingModel.getBuildingById(data, connection);
Task.insertBuilding = (data, connection) => BuildingModel.insertBuilding(data, connection);
Task.updateBuildingById = (data, connection) => BuildingModel.updateBuildingById(data, connection);
Task.deleteBuildingById = (data, connection) => BuildingModel.deleteBuildingById(data, connection);
Task.checkBuilding = (data, connection) => BuildingModel.checkBuilding(data, connection);

module.exports = Task;
