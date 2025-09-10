// Controllers/base/learningSubGroup.controller.js

const { LessonLearnedService } = require('../../services');

const Task = function (task) {
    this.task = task.task;
}
Task.getLessonLearnedBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await LessonLearnedService.getLessonLearnedBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getLessonLearnedById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await LessonLearnedService.getLessonLearnedById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertLessonLearned = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await LessonLearnedService.insertLessonLearned(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateLessonLearnedById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await LessonLearnedService.updateLessonLearnedById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteLessonLearnedById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await LessonLearnedService.deleteLessonLearnedById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
