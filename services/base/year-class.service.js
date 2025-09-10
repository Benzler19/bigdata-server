// Services/base/title.service.js

const { YearClassModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getYearClassBy = (data, connection) => YearClassModel.getYearClassBy(data, connection);
Task.getYearClassById = (data, connection) => YearClassModel.getYearClassById(data, connection);
Task.insertYearClass = (data, connection) => YearClassModel.insertYearClass(data, connection);
Task.updateYearClassById = (data, connection) => YearClassModel.updateYearClassById(data, connection);
Task.deleteYearClassById = (data, connection) => YearClassModel.deleteYearClassById(data, connection);

module.exports = Task;
