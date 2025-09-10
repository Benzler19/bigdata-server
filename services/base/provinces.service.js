// Models/base/building.Model.js
const { ProvinceModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getProvincesBy = (data, connection) => ProvinceModel.getProvincesBy(data, connection);
Task.getProvincesById = (data, connection) => ProvinceModel.getProvincesById(data, connection);
Task.insertProvinces = (data, connection) => ProvinceModel.insertProvinces(data, connection);
Task.updateProvincesById = (data, connection) => ProvinceModel.updateProvincesById(data, connection);
Task.deleteProvincesById = (data, connection) => ProvinceModel.deleteProvincesById(data, connection);

module.exports = Task;
