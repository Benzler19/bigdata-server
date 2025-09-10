// services/base/building.service.js
const { TeacherCourseModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getTeacherCourseBy = (data, connection) => TeacherCourseModel.getTeacherCourseBy(data, connection);
Task.getTeacherCourseById = (data, connection) => TeacherCourseModel.getTeacherCourseById(data, connection);
Task.insertTeacherCourse = (data, connection) => TeacherCourseModel.insertTeacherCourse(data, connection);
Task.updateTeacherCourseById = (data, connection) => TeacherCourseModel.updateTeacherCourseById(data, connection);
Task.deleteTeacherCourseById = (data, connection) => TeacherCourseModel.deleteTeacherCourseById(data, connection);

module.exports = Task;
