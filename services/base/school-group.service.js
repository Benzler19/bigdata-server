// services/base/building.service.js
const { SchoolGroupModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getSchoolGroupBy = (data, connection) => SchoolGroupModel.getSchoolGroupBy(data, connection);
Task.getSchoolGroupById = (data, connection) => SchoolGroupModel.getSchoolGroupById(data, connection);
Task.insertSchoolGroup = (data, connection) => SchoolGroupModel.insertSchoolGroup(data, connection);
Task.updateSchoolGroupById = (data, connection) => SchoolGroupModel.updateSchoolGroupById(data, connection);
Task.deleteSchoolGroupById = (data, connection) => SchoolGroupModel.deleteSchoolGroupById(data, connection);
Task.getSchoolGroupBySchool = (data, connection) => SchoolGroupModel.getSchoolGroupBySchool(data, connection);

module.exports = Task;
