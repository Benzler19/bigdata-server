// Services/base/building.Service.js

const { EduDevPlanService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getEduDevPlanBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await EduDevPlanService.getEduDevPlanBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getEduDevPlanById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await EduDevPlanService.getEduDevPlanById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertEduDevPlan = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await EduDevPlanService.insertEduDevPlan(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateEduDevPlanById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await EduDevPlanService.updateEduDevPlanById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteEduDevPlanById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await EduDevPlanService.deleteEduDevPlanById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
