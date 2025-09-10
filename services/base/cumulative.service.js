// services/base/cumulative.service.js
const { CumulativeModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getCumulativeBy = (data, connection) => CumulativeModel.getCumulativeBy(data, connection);
Task.getCumulativeById = (data, connection) => CumulativeModel.getCumulativeById(data, connection);
Task.insertCumulative = (data, connection) => CumulativeModel.insertCumulative(data, connection);
Task.updateCumulativeById = (data, connection) => CumulativeModel.updateCumulativeById(data, connection);
Task.deleteCumulativeById = (data, connection) => CumulativeModel.deleteCumulativeById(data, connection);

module.exports = Task;
