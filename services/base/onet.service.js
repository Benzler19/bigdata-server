// services/base/onet.service.js
const { OnetModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getOnetBy = (data, connection) => OnetModel.getOnetBy(data, connection);
Task.getOnetById = (data, connection) => OnetModel.getOnetById(data, connection);
Task.insertOnet = (data, connection) => OnetModel.insertOnet(data, connection);
Task.updateOnetById = (data, connection) => OnetModel.updateOnetById(data, connection);
Task.deleteOnetById = (data, connection) => OnetModel.deleteOnetById(data, connection);

module.exports = Task;
