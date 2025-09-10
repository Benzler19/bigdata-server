// Services/base/building.Service.js

const { TrainingService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getTrainingBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await TrainingService.getTrainingBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getTrainingById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await TrainingService.getTrainingById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertTraining = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TrainingService.insertTraining(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateTrainingById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TrainingService.updateTrainingById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteTrainingById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TrainingService.deleteTrainingById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
