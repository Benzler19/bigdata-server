// services/base/building.service.js
const { NumberPP3Model } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getExportPP3CreditBy = (data, connection) => NumberPP3Model.getExportPP3CreditBy(data, connection);
Task.getMaxReadAnalysis = (data, connection) => NumberPP3Model.getMaxReadAnalysis(data, connection);
Task.getNumberPP3By = (data, connection) => NumberPP3Model.getNumberPP3By(data, connection);
Task.getNumberPP3ById = (data, connection) => NumberPP3Model.getNumberPP3ById(data, connection);
Task.insertNumberPP3 = (data, connection) => NumberPP3Model.insertNumberPP3(data, connection);
Task.updateNumberPP3ById = (data, connection) => NumberPP3Model.updateNumberPP3ById(data, connection);
Task.deleteNumberPP3ById = (data, connection) => NumberPP3Model.deleteNumberPP3ById(data, connection);

module.exports = Task;
