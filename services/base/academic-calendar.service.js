// services/base/building.service.js
const { AcademicCalenderModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getAcademicCalendarBy = (data, connection) => AcademicCalenderModel.getAcademicCalendarBy(data, connection);
Task.getAcademicCalendarById = (data, connection) => AcademicCalenderModel.getAcademicCalendarById(data, connection);
Task.insertAcademicCalendar = (data, connection) => AcademicCalenderModel.insertAcademicCalendar(data, connection);
Task.updateAcademicCalendarById = (data, connection) => AcademicCalenderModel.updateAcademicCalendarById(data, connection);
Task.deleteAcademicCalendarById = (data, connection) => AcademicCalenderModel.deleteAcademicCalendarById(data, connection);

module.exports = Task;
