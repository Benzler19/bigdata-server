const { NrruModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getStudentNrruBy = (data, connection) => NrruModel.getStudentNrruBy(data, connection);
Task.getStaffNrruBy = (data, connection) => NrruModel.getStaffNrruBy(data, connection);
Task.getUserNrruBy = (data, connection) => NrruModel.getUserNrruBy(data, connection);


module.exports = Task;
