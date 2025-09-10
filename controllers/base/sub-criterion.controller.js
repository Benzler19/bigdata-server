// Services/base/building.Service.js

const { SubCriterionService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getSubCriterionBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await SubCriterionService.getSubCriterionBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getSubCriterionById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await SubCriterionService.getSubCriterionById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertSubCriterion = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SubCriterionService.insertSubCriterion(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateSubCriterionById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SubCriterionService.updateSubCriterionById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteSubCriterionById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SubCriterionService.deleteSubCriterionById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
