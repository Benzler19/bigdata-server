// services/base/learningSubGroup.service.js

const { LessonLearnedModel } = require('../../models');

const Task = function (task) {
    this.task = task.task;
};

Task.getLessonLearnedBy = (data, connection) => LessonLearnedModel.getLessonLearnedBy(data, connection);
Task.getLessonLearnedById = (data, connection) => LessonLearnedModel.getLessonLearnedById(data, connection);
Task.insertLessonLearned = (data, connection) => LessonLearnedModel.insertLessonLearned(data, connection);
Task.updateLessonLearnedById = (data, connection) => LessonLearnedModel.updateLessonLearnedById(data, connection);
Task.deleteLessonLearnedById = (data, connection) => LessonLearnedModel.deleteLessonLearnedById(data, connection);

module.exports = Task;
