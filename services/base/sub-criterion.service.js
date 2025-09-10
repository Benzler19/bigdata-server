// services/base/sub-criterion.service.js
const { SubCriterionModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getSubCriterionBy = (data, connection) => SubCriterionModel.getSubCriterionBy(data, connection);
Task.getSubCriterionById = (data, connection) => SubCriterionModel.getSubCriterionById(data, connection);
Task.insertSubCriterion = (data, connection) => SubCriterionModel.insertSubCriterion(data, connection);
Task.updateSubCriterionById = (data, connection) => SubCriterionModel.updateSubCriterionById(data, connection);
Task.deleteSubCriterionById = (data, connection) => SubCriterionModel.deleteSubCriterionById(data, connection);

module.exports = Task;
