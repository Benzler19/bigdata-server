// services/base/award.service.js

const { AwardModel, StudentInAwardModel } = require("../../models");

const { v4: uuidv4 } = require("uuid");
const Task = function (task) {
  this.task = task.task;
};

Task.getAwardBy = (data, connection) => AwardModel.getAwardBy(data, connection);
Task.getAwardById = (data, connection) => AwardModel.getAwardById(data, connection);
Task.insertAward = (data, connection) => AwardModel.insertAward(data, connection);
Task.updateAwardById = (data, connection) => AwardModel.updateAwardById(data, connection);
Task.deleteAwardById = (data, connection) => AwardModel.deleteAwardById(data, connection);

Task.insertStudentInAwardSet = async (data, connection) => {
  try {
    const award_table_uuid = uuidv4();
    const awardObject = {
      award_table_uuid: award_table_uuid,
      award_project_name: data.award_project_name,
      award_name: data.award_name,
      recipient: data.recipient,
      award_day: data.award_day,
      year_class_table_uuid: data.year_class_table_uuid,
      award_type: data.award_type,
      award_status: data.award_status,
      location: data.location,
      responsible_person: data.responsible_person,
      description: data.description,
      school_table_uuid: data.school_table_uuid,
      award_level: data.award_level,
      target: data.target,
      create_by: data.create_by,
    };
    await AwardModel.insertAward(awardObject, connection);

    const studentInAwardObject = {
      award_table_uuid: award_table_uuid,
      target: data.target,
      create_by: data.create_by,
    };
    await StudentInAwardModel.insertStudentInAward(studentInAwardObject, connection);
  } catch (error) {
    throw error;
  }
};

Task.deleteStudentInAwardAllById = async (data, connection) => {
  try {
    const awardObject = {
      award_table_uuid: data.award_table_uuid,
    };
    await AwardModel.deleteAwardById(awardObject, connection);

    const studentInAwardObject = {
      award_table_uuid: data.award_table_uuid,
    };
    await StudentInAwardModel.deleteStudentInAwardById(studentInAwardObject, connection);
  } catch (error) {
    throw error;
  }
};

Task.updateStudentInAwardById = async (data, connection) => {
  try {
    const awardObject = {
        award_table_uuid: data.award_table_uuid,
        award_project_name: data.award_project_name,
        award_name: data.award_name,
        recipient: data.recipient,
        award_day: data.award_day,
        year_class_table_uuid: data.year_class_table_uuid,
        award_type: data.award_type,
        award_status: data.award_status,
        location: data.location,
        responsible_person: data.responsible_person,
        description: data.description,
        school_table_uuid: data.school_table_uuid,
        award_level: data.award_level,
        target: data.target,
        update: data.update,
    };
    const studentInAwardObject = {
      target: data.target,
      award_table_uuid: data.award_table_uuid,
      update_by: data.update_by,
    };

    const deleteStudentInAwardObject = {
      deleteSource: data.deleteSource,
      award_table_uuid: data.award_table_uuid,
    };
    await StudentInAwardModel.deleteAllStudentInAwardById(deleteStudentInAwardObject, connection);
    await AwardModel.updateAwardById(awardObject, connection);
    await StudentInAwardModel.updateStudentInAwardById(studentInAwardObject, connection);
  } catch (error) {
    throw error;
  }
};

module.exports = Task;
