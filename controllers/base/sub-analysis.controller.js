// Services/base/building.Service.js

const { SubAnalysisService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getSubAnalysisBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await SubAnalysisService.getSubAnalysisBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getSubAnalysisById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await SubAnalysisService.getSubAnalysisById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertSubAnalysis = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SubAnalysisService.insertSubAnalysis(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateSubAnalysisById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SubAnalysisService.updateSubAnalysisById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteSubAnalysisById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SubAnalysisService.deleteSubAnalysisById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
