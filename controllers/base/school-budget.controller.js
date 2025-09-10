// Controllers/base/school-budget.route.js

const { SchoolBudgetService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getSchoolBudgetBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await SchoolBudgetService.getSchoolBudgetBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getSchoolBudgetById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await SchoolBudgetService.getSchoolBudgetById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertSchoolBudget = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SchoolBudgetService.insertSchoolBudget(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateSchoolBudgetById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SchoolBudgetService.updateSchoolBudgetById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteSchoolBudgetById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SchoolBudgetService.deleteSchoolBudgetById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getSchoolBudgetBySchoolAll = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SchoolBudgetService.getSchoolBudgetBySchoolAll(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
