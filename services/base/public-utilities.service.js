// Services/base/position.service.js

const { PublicUtilitiesModel } = require('../../models');

const Task = function (Task) {
    this.Task = Task.Task
}

Task.getPublicUtilitiesBy = (data, connection) => PublicUtilitiesModel.getPublicUtilitiesBy(data, connection);
Task.getPublicUtilitiesById = (data, connection) => PublicUtilitiesModel.getPublicUtilitiesById(data, connection);
Task.insertPublicUtilities = (data, connection) => PublicUtilitiesModel.insertPublicUtilities(data, connection);
Task.updatePublicUtilitiesById = (data, connection) => PublicUtilitiesModel.updatePublicUtilitiesById(data, connection);
Task.deletePublicUtilitiesById = (data, connection) => PublicUtilitiesModel.deletePublicUtilitiesById(data, connection);

module.exports = Task;
