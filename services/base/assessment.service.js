// services/base/assessment.service.js

const { AssessmentModel } = require('../../models');

const Task = function (task) {
    this.task = task.task;
};

Task.getAssessmentBy = (data, connection) => AssessmentModel.getAssessmentBy(data, connection);
Task.getAssessmentById = (data, connection) => AssessmentModel.getAssessmentById(data, connection);
Task.insertAssessment = (data, connection) => AssessmentModel.insertAssessment(data, connection);
Task.updateAssessmentById = (data, connection) => AssessmentModel.updateAssessmentById(data, connection);
Task.deleteAssessmentById = (data, connection) => AssessmentModel.deleteAssessmentById(data, connection);

module.exports = Task;
