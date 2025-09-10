// services/base/curriculum.service.js
const { AbilityToStudyModel, ScoreModel } = require("../../models");
const { v4: uuidv4 } = require("uuid");

const Task = function (task) {
  this.task = task.task;
};

Task.getAbilityToStudyBy = (data, connection) => AbilityToStudyModel.getAbilityToStudyBy(data, connection);
Task.getAbilityToStudyById = (data, connection) => AbilityToStudyModel.getAbilityToStudyById(data, connection);
Task.deleteAbilityToStudyById = (data, connection) => AbilityToStudyModel.deleteAbilityToStudyById(data, connection);
Task.getAbilityToStudyPP6By = (data, connection) => AbilityToStudyModel.getAbilityToStudyPP6By(data, connection);

Task.insertAbilityToStudy = async (data, connection) => {
  let newDataSet = JSON.parse(data.ability_to_data);
  let uuids_student = [];
  newDataSet.map(async (item, index) => {
    uuids_student.push(item.student_table_uuid);
  });
  data.student_table_uuid = uuids_student;
  const scoreData = await ScoreModel.getScoreBy(data, connection);
  if (scoreData.data != "" && scoreData.data != null) {
    data.title_score_table_uuid = scoreData.data[0].title_score_table_uuid;
    data.student = newDataSet;
    await AbilityToStudyModel.updateAbilityScore(data, connection);
  } else {
    data.student = newDataSet;
    await AbilityToStudyModel.insertAbilityScore(data, connection);
  }
  const abilityData = await AbilityToStudyModel.insertAbilityToStudy(data, connection);
};
Task.updateAbilityToStudyById = async (data, connection) => {
  let newDataSet = JSON.parse(data.ability_to_data);
  let uuids_student = [];
  newDataSet.map(async (item, index) => {
    uuids_student.push(item.student_table_uuid);
  });
  data.student_table_uuid = uuids_student;
  const scoreData = await ScoreModel.getScoreBy(data, connection);
  if (scoreData.data != "" && scoreData.data != null) {
    data.title_score_table_uuid = scoreData.data[0].title_score_table_uuid;
    data.student = newDataSet;
    await AbilityToStudyModel.updateAbilityScore(data, connection);
  } else {
    data.student = newDataSet;
    await AbilityToStudyModel.insertAbilityScore(data, connection);
  }
  AbilityToStudyModel.updateAbilityToStudyById(data, connection);
};

module.exports = Task;
