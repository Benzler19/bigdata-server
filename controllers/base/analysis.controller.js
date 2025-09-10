// Services/base/building.Service.js

const { AnalysisService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getAnalysisBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await AnalysisService.getAnalysisBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getAnalysisById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await AnalysisService.getAnalysisById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertAnalysis = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AnalysisService.insertAnalysis(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateAnalysisById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AnalysisService.updateAnalysisById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteAnalysisById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AnalysisService.deleteAnalysisById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
