// services/base/learningSubGroup.service.js

const { LearningSubGroupModel } = require('../../models');

const Task = function (task) {
    this.task = task.task;
};

Task.getLearningSubGroupBy = (data, connection) => LearningSubGroupModel.getLearningSubGroupBy(data, connection);
Task.getLearningSubGroupById = (data, connection) => LearningSubGroupModel.getLearningSubGroupById(data, connection);
Task.insertLearningSubGroup = (data, connection) => LearningSubGroupModel.insertLearningSubGroup(data, connection);
Task.updateLearningSubGroupById = (data, connection) => LearningSubGroupModel.updateLearningSubGroupById(data, connection);
Task.deleteLearningSubGroupById = (data, connection) => LearningSubGroupModel.deleteLearningSubGroupById(data, connection);

module.exports = Task;
