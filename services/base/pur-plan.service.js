// services/base/building.service.js
const { PurPlanModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getPurPlanBy = (data, connection) => PurPlanModel.getPurPlanBy(data, connection);
Task.getPurPlanById = (data, connection) => PurPlanModel.getPurPlanById(data, connection);
Task.insertPurPlan = (data, connection) => PurPlanModel.insertPurPlan(data, connection);
Task.updatePurPlanById = (data, connection) => PurPlanModel.updatePurPlanById(data, connection);
Task.deletePurPlanById = (data, connection) => PurPlanModel.deletePurPlanById(data, connection);

module.exports = Task;
