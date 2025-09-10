// Services/base/building.Service.js

const { CumulativeService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getCumulativeBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await CumulativeService.getCumulativeBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getCumulativeById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await CumulativeService.getCumulativeById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertCumulative = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await CumulativeService.insertCumulative(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateCumulativeById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await CumulativeService.updateCumulativeById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteCumulativeById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await CumulativeService.deleteCumulativeById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
