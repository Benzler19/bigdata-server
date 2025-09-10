// services/base/classroom.service.js

const { CommanBudYearModel } = require('../../models');

const Task = function (task) {
    this.task = task.task;
};

Task.getCommanBudYearBy = (data, connection) => CommanBudYearModel.getCommanBudYearBy(data, connection);
Task.getCommanBudYearById = (data, connection) => CommanBudYearModel.getCommanBudYearById(data, connection);
Task.insertCommanBudYear = (data, connection) => CommanBudYearModel.insertCommanBudYear(data, connection);
Task.updateCommanBudYearById = (data, connection) => CommanBudYearModel.updateCommanBudYearById(data, connection);
Task.deleteCommanBudYearById = (data, connection) => CommanBudYearModel.deleteCommanBudYearById(data, connection);

module.exports = Task;


