// Services/base/building.Service.js

const { HomeroomTeacherService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getHomeroomTeacherBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await HomeroomTeacherService.getHomeroomTeacherBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getHomeroomTeacherById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await HomeroomTeacherService.getHomeroomTeacherById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertHomeroomTeacher = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await HomeroomTeacherService.insertHomeroomTeacher(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateHomeroomTeacherById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await HomeroomTeacherService.updateHomeroomTeacherById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteHomeroomTeacherById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await HomeroomTeacherService.deleteHomeroomTeacherById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getHomeroomStudentBy = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await HomeroomTeacherService.getHomeroomStudentBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});



module.exports = Task;
