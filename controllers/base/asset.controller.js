// Services/base/building.Service.js

const { AssetService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getAssetBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await AssetService.getAssetBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getAssetById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await AssetService.getAssetById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertAsset = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AssetService.insertAsset(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateAssetById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AssetService.updateAssetById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteAssetById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AssetService.deleteAssetById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
