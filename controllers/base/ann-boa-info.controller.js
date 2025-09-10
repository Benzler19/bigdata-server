// Services/base/building.Service.js

const { AnnBoaInfoService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getAnnBoaInfoBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await AnnBoaInfoService.getAnnBoaInfoBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getAnnBoaInfoById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await AnnBoaInfoService.getAnnBoaInfoById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertAnnBoaInfo = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AnnBoaInfoService.insertAnnBoaInfo(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateAnnBoaInfoById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AnnBoaInfoService.updateAnnBoaInfoById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteAnnBoaInfoById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AnnBoaInfoService.deleteAnnBoaInfoById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
