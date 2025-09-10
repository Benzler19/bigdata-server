// services/base/building.service.js
const { AnnounceOfBecModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getAnnounceOfBecBy = (data, connection) => AnnounceOfBecModel.getAnnounceOfBecBy(data, connection);
Task.getAnnounceOfBecById = (data, connection) => AnnounceOfBecModel.getAnnounceOfBecById(data, connection);
Task.insertAnnounceOfBec = (data, connection) => AnnounceOfBecModel.insertAnnounceOfBec(data, connection);
Task.updateAnnounceOfBecById = (data, connection) => AnnounceOfBecModel.updateAnnounceOfBecById(data, connection);
Task.deleteAnnounceOfBecById = (data, connection) => AnnounceOfBecModel.deleteAnnounceOfBecById(data, connection);

module.exports = Task;
