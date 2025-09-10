// Services/base/building.Service.js

const { NumberPP3Service } = require('../../services');

const Task = function (task) {

    this.task = task.task;
}
Task.getExportPP3CreditBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await NumberPP3Service.getExportPP3CreditBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});
Task.getMaxReadAnalysis = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await NumberPP3Service.getMaxReadAnalysis(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});
Task.getNumberPP3By = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await NumberPP3Service.getNumberPP3By(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getNumberPP3ById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await NumberPP3Service.getNumberPP3ById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertNumberPP3 = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await NumberPP3Service.insertNumberPP3(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateNumberPP3ById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await NumberPP3Service.updateNumberPP3ById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteNumberPP3ById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await NumberPP3Service.deleteNumberPP3ById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
