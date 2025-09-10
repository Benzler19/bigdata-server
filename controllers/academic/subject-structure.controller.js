// Services/base/building.Service.js

const { SubjectStructureService } = require('../../services');

const Task = function (task) {

    this.task = task.task;
}

Task.getSubjectStructureBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await SubjectStructureService.getSubjectStructureBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getSubjectStructureById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await SubjectStructureService.getSubjectStructureById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertSubjectStructure = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SubjectStructureService.insertSubjectStructure(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateSubjectStructureById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SubjectStructureService.updateSubjectStructureById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteSubjectStructureById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SubjectStructureService.deleteSubjectStructureById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
