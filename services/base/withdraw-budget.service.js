// services/base/building.service.js
const { WithdrawBudgetModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getWithdrawBudgetBy = (data, connection) => WithdrawBudgetModel.getWithdrawBudgetBy(data, connection);
Task.getWithdrawBudgetById = (data, connection) => WithdrawBudgetModel.getWithdrawBudgetById(data, connection);
Task.insertWithdrawBudget = (data, connection) => WithdrawBudgetModel.insertWithdrawBudget(data, connection);
Task.updateWithdrawBudgetById = (data, connection) => WithdrawBudgetModel.updateWithdrawBudgetById(data, connection);
Task.deleteWithdrawBudgetById = (data, connection) => WithdrawBudgetModel.deleteWithdrawBudgetById(data, connection);

module.exports = Task;
