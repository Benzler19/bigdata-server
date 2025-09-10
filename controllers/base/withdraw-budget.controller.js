// Services/base/building.Service.js

const { WithdrawBudgetService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getWithdrawBudgetBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await WithdrawBudgetService.getWithdrawBudgetBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getWithdrawBudgetById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await WithdrawBudgetService.getWithdrawBudgetById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertWithdrawBudget = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await WithdrawBudgetService.insertWithdrawBudget(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateWithdrawBudgetById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await WithdrawBudgetService.updateWithdrawBudgetById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteWithdrawBudgetById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await WithdrawBudgetService.deleteWithdrawBudgetById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
