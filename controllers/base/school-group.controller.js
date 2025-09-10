// Services/base/building.Service.js

const { SchoolGroupService } = require('../../services');

const Task = function (task) {
    
    this.task = task.task;
}

Task.getSchoolGroupBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await SchoolGroupService.getSchoolGroupBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getSchoolGroupById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await SchoolGroupService.getSchoolGroupById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertSchoolGroup = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SchoolGroupService.insertSchoolGroup(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateSchoolGroupById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SchoolGroupService.updateSchoolGroupById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteSchoolGroupById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SchoolGroupService.deleteSchoolGroupById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getSchoolGroupBySchool = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await SchoolGroupService.getSchoolGroupBySchool(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
