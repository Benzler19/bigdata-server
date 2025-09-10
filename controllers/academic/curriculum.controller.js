// Controllers/base/curriculum.controller.js

const { CurriculumService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getCurriculumBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await CurriculumService.getCurriculumBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getCurriculumById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await CurriculumService.getCurriculumById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});
Task.getCurriculumByYearClassID = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await CurriculumService.getCurriculumByYearClassID(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});
Task.insertCurriculum = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await CurriculumService.insertCurriculum(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateCurriculumById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await CurriculumService.updateCurriculumById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteCurriculumById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await CurriculumService.deleteCurriculumById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertCurriculumSchoolBudget = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await CurriculumService.insertCurriculumSchoolBudget(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateCurriculumSchoolBudgetById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await CurriculumService.updateCurriculumSchoolBudgetById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteCurriculumSchoolBudgetById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await CurriculumService.deleteCurriculumSchoolBudgetById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
