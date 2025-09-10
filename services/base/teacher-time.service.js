// Services/base/teacher-time.service.js

const { TeacherTimeModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getTeacherTimeBy = (data, connection) => TeacherTimeModel.getTeacherTimeBy(data, connection);
Task.getTeacherTimeSummaryBy = (data, connection) => TeacherTimeModel.getTeacherTimeSummaryBy(data, connection);
Task.getTeacherTimeSubjectBy = (data, connection) => TeacherTimeModel.getTeacherTimeSubjectBy(data, connection);
Task.getTeacherTimeBySubClass = (data, connection) => TeacherTimeModel.getTeacherTimeBySubClass(data, connection);
Task.getTeacherTimeById = (data, connection) => TeacherTimeModel.getTeacherTimeById(data, connection);
Task.insertTeacherTime = (data, connection) => TeacherTimeModel.insertTeacherTime(data, connection);
Task.updateTeacherTimeById = (data, connection) => TeacherTimeModel.updateTeacherTimeById(data, connection);
Task.deleteTeacherTimeById = (data, connection) => TeacherTimeModel.deleteTeacherTimeById(data, connection);

module.exports = Task;
