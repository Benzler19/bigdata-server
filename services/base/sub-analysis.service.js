// services/base/building.service.js
const { SubAnalysisModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getSubAnalysisBy = (data, connection) => SubAnalysisModel.getSubAnalysisBy(data, connection);
Task.getSubAnalysisById = (data, connection) => SubAnalysisModel.getSubAnalysisById(data, connection);
Task.insertSubAnalysis = (data, connection) => SubAnalysisModel.insertSubAnalysis(data, connection);
Task.updateSubAnalysisById = (data, connection) => SubAnalysisModel.updateSubAnalysisById(data, connection);
Task.deleteSubAnalysisById = (data, connection) => SubAnalysisModel.deleteSubAnalysisById(data, connection);

module.exports = Task;
