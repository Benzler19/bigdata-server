// services/base/learningSubGroup.service.js

const { StudentAssessmentModel } = require("../../models");

const Task = function (task) {
  this.task = task.task;
};

Task.getStudentAssessmentBy = (data, connection) => StudentAssessmentModel.getStudentAssessmentBy(data, connection);
Task.getStudentAssessmentId = (data, connection) => StudentAssessmentModel.getStudentAssessmentId(data, connection);
Task.insertStudentAssessment = (data, connection) => StudentAssessmentModel.insertStudentAssessment(data, connection);
Task.updateStudentAssessmentId = (data, connection) => StudentAssessmentModel.updateStudentAssessmentId(data, connection);
Task.deleteStudentAssessmentId = (data, connection) => StudentAssessmentModel.deleteStudentAssessmentId(data, connection);
Task.getStudentAssessmentStudentBy = (data, connection) => StudentAssessmentModel.getStudentAssessmentStudentBy(data, connection);

module.exports = Task;
