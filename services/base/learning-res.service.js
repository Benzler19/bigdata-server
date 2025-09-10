// services/base/building.service.js
const { LearningResModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getLearningResBy = (data, connection) => LearningResModel.getLearningResBy(data, connection);
Task.getLearningResById = (data, connection) => LearningResModel.getLearningResById(data, connection);
Task.insertLearningRes = (data, connection) => LearningResModel.insertLearningRes(data, connection);
Task.updateLearningResById = (data, connection) => LearningResModel.updateLearningResById(data, connection);
Task.deleteLearningResById = (data, connection) => LearningResModel.deleteLearningResById(data, connection);

module.exports = Task;
