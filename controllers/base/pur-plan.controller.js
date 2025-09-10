// Services/base/building.Service.js

const { PurPlanService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getPurPlanBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await PurPlanService.getPurPlanBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getPurPlanById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await PurPlanService.getPurPlanById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertPurPlan = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await PurPlanService.insertPurPlan(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updatePurPlanById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await PurPlanService.updatePurPlanById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deletePurPlanById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await PurPlanService.deletePurPlanById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
