const { AcademicYearModel } = require('../../models');

const Task = function (task) {
    this.task = task.task;
};

Task.getAcademicYearBy = (data, connection) => AcademicYearModel.getAcademicYearBy(data, connection);
Task.getAcademicYearById = (data, connection) => AcademicYearModel.getAcademicYearById(data, connection);
Task.insertAcademicYear = (data, connection) => AcademicYearModel.insertAcademicYear(data, connection);
Task.updateAcademicYearById = (data, connection) => AcademicYearModel.updateAcademicYearById(data, connection);
Task.deleteAcademicYearById = (data, connection) => AcademicYearModel.deleteAcademicYearById(data, connection);

module.exports = Task;
