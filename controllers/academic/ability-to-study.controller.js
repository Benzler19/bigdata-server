// Controllers/base/curriculum.controller.js

const { AbilityToStudyService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}

Task.getAbilityToStudyBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await AbilityToStudyService.getAbilityToStudyBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getAbilityToStudyById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await AbilityToStudyService.getAbilityToStudyById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertAbilityToStudy = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AbilityToStudyService.insertAbilityToStudy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateAbilityToStudyById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AbilityToStudyService.updateAbilityToStudyById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteAbilityToStudyById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AbilityToStudyService.deleteAbilityToStudyById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getAbilityToStudyPP6By = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await AbilityToStudyService.getAbilityToStudyPP6By(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


module.exports = Task;
