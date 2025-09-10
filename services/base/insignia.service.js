// services/base/building.service.js
const { InsigniaModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getInsigniaBy = (data, connection) => InsigniaModel.getInsigniaBy(data, connection);
Task.getInsigniaById = (data, connection) => InsigniaModel.getInsigniaById(data, connection);
Task.insertInsignia = (data, connection) => InsigniaModel.insertInsignia(data, connection);
Task.updateInsigniaById = (data, connection) => InsigniaModel.updateInsigniaById(data, connection);
Task.deleteInsigniaById = (data, connection) => InsigniaModel.deleteInsigniaById(data, connection);

module.exports = Task;
