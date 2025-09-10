// services/base/building.service.js
const { TrainingModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getTrainingBy = (data, connection) => TrainingModel.getTrainingBy(data, connection);
Task.getTrainingById = (data, connection) => TrainingModel.getTrainingById(data, connection);
Task.insertTraining = (data, connection) => TrainingModel.insertTraining(data, connection);
Task.updateTrainingById = (data, connection) => TrainingModel.updateTrainingById(data, connection);
Task.deleteTrainingById = (data, connection) => TrainingModel.deleteTrainingById(data, connection);

module.exports = Task;
