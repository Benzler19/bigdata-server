// services/base/classroom.service.js

const { ClassroomModel } = require('../../models');

const Task = function (task) {
    this.task = task.task;
};

Task.getClassroomBy = (data, connection) => ClassroomModel.getClassroomBy(data, connection);
Task.getClassroomById = (data, connection) => ClassroomModel.getClassroomById(data, connection);
Task.insertClassroom = (data, connection) => ClassroomModel.insertClassroom(data, connection);
Task.updateClassroomById = (data, connection) => ClassroomModel.updateClassroomById(data, connection);
Task.deleteClassroomById = (data, connection) => ClassroomModel.deleteClassroomById(data, connection);
Task.checkClassRoom = (data, connection) => ClassroomModel.checkClassRoom(data, connection);

module.exports = Task;


