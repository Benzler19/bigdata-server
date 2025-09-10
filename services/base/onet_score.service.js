// services/base/learningSubGroup.service.js

const { OnetScoreModel } = require("../../models");

const Task = function (task) {
  this.task = task.task;
};

Task.getOnetScoreBy = (data, connection) =>
  OnetScoreModel.getOnetScoreBy(data, connection);
Task.getOnetScoreId = (data, connection) =>
  OnetScoreModel.getOnetScoreId(data, connection);
Task.insertOnetScore = (data, connection) =>
  OnetScoreModel.insertOnetScore(data, connection);
Task.updateOnetScoreId = (data, connection) =>
  OnetScoreModel.updateOnetScoreId(data, connection);
Task.deleteOnetScoreId = (data, connection) =>
  OnetScoreModel.deleteOnetScoreId(data, connection);
Task.getOnetScoreStudentBy = (data, connection) =>
  OnetScoreModel.getOnetScoreStudentBy(data, connection);

module.exports = Task;
