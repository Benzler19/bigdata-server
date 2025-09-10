// services/base/building.service.js
const { AnnBoaInfoModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getAnnBoaInfoBy = (data, connection) => AnnBoaInfoModel.getAnnBoaInfoBy(data, connection);
Task.getAnnBoaInfoById = (data, connection) => AnnBoaInfoModel.getAnnBoaInfoById(data, connection);
Task.insertAnnBoaInfo = (data, connection) => AnnBoaInfoModel.insertAnnBoaInfo(data, connection);
Task.updateAnnBoaInfoById = (data, connection) => AnnBoaInfoModel.updateAnnBoaInfoById(data, connection);
Task.deleteAnnBoaInfoById = (data, connection) => AnnBoaInfoModel.deleteAnnBoaInfoById(data, connection);

module.exports = Task;
