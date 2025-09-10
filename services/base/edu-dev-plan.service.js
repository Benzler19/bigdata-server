// services/base/building.service.js
const { EduDevPlanModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getEduDevPlanBy = (data, connection) => EduDevPlanModel.getEduDevPlanBy(data, connection);
Task.getEduDevPlanById = (data, connection) => EduDevPlanModel.getEduDevPlanById(data, connection);
Task.insertEduDevPlan = (data, connection) => EduDevPlanModel.insertEduDevPlan(data, connection);
Task.updateEduDevPlanById = (data, connection) => EduDevPlanModel.updateEduDevPlanById(data, connection);
Task.deleteEduDevPlanById = (data, connection) => EduDevPlanModel.deleteEduDevPlanById(data, connection);

module.exports = Task;
