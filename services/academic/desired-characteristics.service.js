// services/base/curriculum.service.js
const { DesiredCharacteristicsModel, ScoreModel, } = require("../../models")
const { v4: uuidv4 } = require('uuid');

const Task = function (task) {
    this.task = task.task;
};

Task.getDesiredCharacteristicsBy = (data, connection) => DesiredCharacteristicsModel.getDesiredCharacteristicsBy(data, connection);
Task.getDesiredCharacteristicsById = (data, connection) => DesiredCharacteristicsModel.getDesiredCharacteristicsById(data, connection);
Task.deleteDesiredCharacteristicsById = (data, connection) => DesiredCharacteristicsModel.deleteDesiredCharacteristicsById(data, connection);

Task.insertDesiredCharacteristics = async (data, connection) => {
    let newDataSet = JSON.parse(data.desired_characteristics_data);
    let uuids_student = [];
    newDataSet.map(async (item, index) => {
      uuids_student.push(item.student_table_uuid);
    });
    data.student_table_uuid = uuids_student;
    const scoreData = await ScoreModel.getScoreBy(data, connection);
    if (scoreData.data != "" && scoreData.data != null) {
      data.title_score_table_uuid = scoreData.data[0].title_score_table_uuid;
      data.student = newDataSet;
      await DesiredCharacteristicsModel.updateDesiredScore(data, connection);
    } else {
      data.student = newDataSet;
      await DesiredCharacteristicsModel.insertDesiredScore(data, connection);
    }
    const abilityData = await DesiredCharacteristicsModel.insertDesiredCharacteristics(data, connection);
  };
  Task.updateDesiredCharacteristicsById = async (data, connection) => {
    let newDataSet = JSON.parse(data.desired_characteristics_data);
    let uuids_student = [];
    newDataSet.map(async (item, index) => {
      uuids_student.push(item.student_table_uuid);
    });
    data.student_table_uuid = uuids_student;
    const scoreData = await ScoreModel.getScoreBy(data, connection);
    if (scoreData.data != "" && scoreData.data != null) {
      data.title_score_table_uuid = scoreData.data[0].title_score_table_uuid;
      data.student = newDataSet;
      await DesiredCharacteristicsModel.updateDesiredScore(data, connection);
    } else {
      data.student = newDataSet;
      await DesiredCharacteristicsModel.insertDesiredScore(data, connection);
    }
    DesiredCharacteristicsModel.updateDesiredCharacteristicsById(data, connection);
  };
module.exports = Task;
