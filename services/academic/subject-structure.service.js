// services/base/building.service.js
const { SubjectStructureModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getSubjectStructureBy = (data, connection) => SubjectStructureModel.getSubjectStructureBy(data, connection);
Task.getSubjectStructureById = (data, connection) => SubjectStructureModel.getSubjectStructureById(data, connection);
Task.insertSubjectStructure = (data, connection) => SubjectStructureModel.insertSubjectStructure(data, connection);
Task.updateSubjectStructureById = (data, connection) => SubjectStructureModel.updateSubjectStructureById(data, connection);
Task.deleteSubjectStructureById = (data, connection) => SubjectStructureModel.deleteSubjectStructureById(data, connection);

module.exports = Task;
