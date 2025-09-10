// services/base/building.service.js
const { DepartmentModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getDepartmentBy = (data, connection) => DepartmentModel.getDepartmentBy(data, connection);
Task.getDepartmentById = (data, connection) => DepartmentModel.getDepartmentById(data, connection);
Task.insertDepartment = (data, connection) => DepartmentModel.insertDepartment(data, connection);
Task.updateDepartmentById = (data, connection) => DepartmentModel.updateDepartmentById(data, connection);
Task.deleteDepartmentById = (data, connection) => DepartmentModel.deleteDepartmentById(data, connection);

module.exports = Task;
