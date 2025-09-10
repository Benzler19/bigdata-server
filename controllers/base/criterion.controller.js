// Services/base/building.Service.js

const { CriterionService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getCriterionBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await CriterionService.getCriterionBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getCriterionById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await CriterionService.getCriterionById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertCriterion = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await CriterionService.insertCriterion(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateCriterionById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await CriterionService.updateCriterionById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteCriterionById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await CriterionService.deleteCriterionById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
