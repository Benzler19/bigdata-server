// services/base/building.service.js
const { HomeroomTeacherModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getHomeroomTeacherBy = (data, connection) => HomeroomTeacherModel.getHomeroomTeacherBy(data, connection);
Task.getHomeroomTeacherById = (data, connection) => HomeroomTeacherModel.getHomeroomTeacherById(data, connection);
Task.insertHomeroomTeacher = (data, connection) => HomeroomTeacherModel.insertHomeroomTeacher(data, connection);
Task.updateHomeroomTeacherById = (data, connection) => HomeroomTeacherModel.updateHomeroomTeacherById(data, connection);
Task.deleteHomeroomTeacherById = (data, connection) => HomeroomTeacherModel.deleteHomeroomTeacherById(data, connection);
Task.getHomeroomStudentBy = (data, connection) => HomeroomTeacherModel.getHomeroomStudentBy(data, connection);
module.exports = Task;
