// services/base/building.service.js
const { TambonsModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getTambonsBy = (data, connection) => TambonsModel.getTambonsBy(data, connection);
Task.getTambonsById = (data, connection) => TambonsModel.getTambonsById(data, connection);
Task.getTambonsByIdAmphures = (data, connection) => TambonsModel.getTambonsByIdAmphures(data, connection);
Task.insertTambons = (data, connection) => TambonsModel.insertTambons(data, connection);
Task.updateTambonsById = (data, connection) => TambonsModel.updateTambonsById(data, connection);
Task.deleteTambonsById = (data, connection) => TambonsModel.deleteTambonsById(data, connection);

module.exports = Task;
