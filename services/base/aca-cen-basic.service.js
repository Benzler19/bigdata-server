// services/base/building.service.js
const { AcaCenBasicModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getAcaCenBasicBy = (data, connection) => AcaCenBasicModel.getAcaCenBasicBy(data, connection);
Task.getAcaCenBasicById = (data, connection) => AcaCenBasicModel.getAcaCenBasicById(data, connection);
Task.insertAcaCenBasic = (data, connection) => AcaCenBasicModel.insertAcaCenBasic(data, connection);
Task.updateAcaCenBasicById = (data, connection) => AcaCenBasicModel.updateAcaCenBasicById(data, connection);
Task.deleteAcaCenBasicById = (data, connection) => AcaCenBasicModel.deleteAcaCenBasicById(data, connection);

module.exports = Task;
