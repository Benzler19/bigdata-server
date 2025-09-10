// Controllers/base/building.controller.js

const { Buildingervice } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getBuildingBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await Buildingervice.getBuildingBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getBuildingById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await Buildingervice.getBuildingById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertBuilding = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await Buildingervice.insertBuilding(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateBuildingById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await Buildingervice.updateBuildingById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteBuildingById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await Buildingervice.deleteBuildingById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.checkBuilding = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await Buildingervice.checkBuilding(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
