// services/base/org_pos.service.js

const { OrgPosModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getOrgPosBy = (data, connection) => OrgPosModel.getOrgPosBy(data, connection);
Task.getOrgPosById = (data, connection) => OrgPosModel.getOrgPosById(data, connection);
Task.insertOrgPos = (data, connection) => OrgPosModel.insertOrgPos(data, connection);
Task.updateOrgPosById = (data, connection) => OrgPosModel.updateOrgPosById(data, connection);
Task.deleteOrgPosById = (data, connection) => OrgPosModel.deleteOrgPosById(data, connection);

module.exports = Task;
