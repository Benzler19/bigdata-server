// services/base/building.service.js
const { AmphuresModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getAmphuresBy = (data, connection) => AmphuresModel.getAmphuresBy(data, connection);
Task.getAmphuresById = (data, connection) => AmphuresModel.getAmphuresById(data, connection);
Task.getAmphuresByProvinceId = (data, connection) => AmphuresModel.getAmphuresByProvinceId(data, connection);
Task.insertAmphures = (data, connection) => AmphuresModel.insertAmphures(data, connection);
Task.updateAmphuresById = (data, connection) => AmphuresModel.updateAmphuresById(data, connection);
Task.deleteAmphuresById = (data, connection) => AmphuresModel.deleteAmphuresById(data, connection);

module.exports = Task;
