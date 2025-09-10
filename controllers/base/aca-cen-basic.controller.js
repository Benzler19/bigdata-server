// Services/base/building.Service.js

const { AcaCenBasicService } = require('../../services');

const Task = function (task) {

    this.task = task.task;
}

Task.getAcaCenBasicBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await AcaCenBasicService.getAcaCenBasicBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getAcaCenBasicById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await AcaCenBasicService.getAcaCenBasicById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertAcaCenBasic = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AcaCenBasicService.insertAcaCenBasic(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateAcaCenBasicById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AcaCenBasicService.updateAcaCenBasicById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteAcaCenBasicById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AcaCenBasicService.deleteAcaCenBasicById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
