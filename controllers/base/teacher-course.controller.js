// Services/base/building.Service.js

const { TeacherCourseService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getTeacherCourseBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await TeacherCourseService.getTeacherCourseBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getTeacherCourseById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await TeacherCourseService.getTeacherCourseById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertTeacherCourse = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TeacherCourseService.insertTeacherCourse(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateTeacherCourseById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TeacherCourseService.updateTeacherCourseById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteTeacherCourseById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TeacherCourseService.deleteTeacherCourseById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
