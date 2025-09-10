// Controllers/classroom.controller.js

const { ClassroomService } = require('../../services');

const Task = function (Task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}

Task.getClassroomBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ClassroomService.getClassroomBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getClassroomById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ClassroomService.getClassroomById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertClassroom = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ClassroomService.insertClassroom(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateClassroomById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ClassroomService.updateClassroomById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteClassroomById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ClassroomService.deleteClassroomById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.checkClassRoom = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ClassroomService.checkClassRoom(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
