// Services/base/building.Service.js

const { AnnounceOfBecService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getAnnounceOfBecBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await AnnounceOfBecService.getAnnounceOfBecBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getAnnounceOfBecById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await AnnounceOfBecService.getAnnounceOfBecById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertAnnounceOfBec = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AnnounceOfBecService.insertAnnounceOfBec(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateAnnounceOfBecById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AnnounceOfBecService.updateAnnounceOfBecById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteAnnounceOfBecById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AnnounceOfBecService.deleteAnnounceOfBecById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
