// Controllers/base/org_pos.controller.js
const { OrgPosService } = require('../../services');

const Task = function (task) {

    this.task = task.task;
}

Task.getOrgPosBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await OrgPosService.getOrgPosBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.getOrgPosById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await OrgPosService.getOrgPosById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertOrgPos = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await OrgPosService.insertOrgPos(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateOrgPosById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await OrgPosService.updateOrgPosById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteOrgPosById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await OrgPosService.deleteOrgPosById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
