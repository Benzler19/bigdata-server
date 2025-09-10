// services/base/building.service.js
const { AnalysisModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getAnalysisBy = (data, connection) => AnalysisModel.getAnalysisBy(data, connection);
Task.getAnalysisById = (data, connection) => AnalysisModel.getAnalysisById(data, connection);
Task.insertAnalysis = (data, connection) => AnalysisModel.insertAnalysis(data, connection);
Task.updateAnalysisById = (data, connection) => AnalysisModel.updateAnalysisById(data, connection);
Task.deleteAnalysisById = (data, connection) => AnalysisModel.deleteAnalysisById(data, connection);

module.exports = Task;
