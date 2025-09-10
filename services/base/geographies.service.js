// services/base/building.service.js
const { GeographiesModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getGeographiesBy = (data, connection) => GeographiesModel.getGeographiesBy(data, connection);
Task.getGeographiesById = (data, connection) => GeographiesModel.getGeographiesById(data, connection);
Task.insertGeographies = (data, connection) => GeographiesModel.insertGeographies(data, connection);
Task.updateGeographiesById = (data, connection) => GeographiesModel.updateGeographiesById(data, connection);
Task.deleteGeographiesById = (data, connection) => GeographiesModel.deleteGeographiesById(data, connection);

module.exports = Task;
