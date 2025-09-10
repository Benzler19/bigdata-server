// services/base/building.service.js
const { ReligionModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getReligionBy = (data, connection) => ReligionModel.getReligionBy(data, connection);
Task.getReligionById = (data, connection) => ReligionModel.getReligionById(data, connection);
Task.insertReligion = (data, connection) => ReligionModel.insertReligion(data, connection);
Task.updateReligionById = (data, connection) => ReligionModel.updateReligionById(data, connection);
Task.deleteReligionById = (data, connection) => ReligionModel.deleteReligionById(data, connection);

module.exports = Task;
