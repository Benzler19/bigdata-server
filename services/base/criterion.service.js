// services/base/criterion.service.js
const { CriterionModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getCriterionBy = (data, connection) => CriterionModel.getCriterionBy(data, connection);
Task.getCriterionById = (data, connection) => CriterionModel.getCriterionById(data, connection);
Task.insertCriterion = (data, connection) => CriterionModel.insertCriterion(data, connection);
Task.updateCriterionById = (data, connection) => CriterionModel.updateCriterionById(data, connection);
Task.deleteCriterionById = (data, connection) => CriterionModel.deleteCriterionById(data, connection);

module.exports = Task;
