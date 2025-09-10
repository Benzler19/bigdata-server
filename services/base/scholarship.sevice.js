// services/base/award.service.js

const { ScholarshipModel, StudentInScholarshipModel } = require("../../models");

const { v4: uuidv4 } = require("uuid");
const Task = function (task) {
  this.task = task.task;
};

Task.getScholarshipBy = (data, connection) => ScholarshipModel.getScholarshipBy(data, connection);
Task.getScholarshipById = (data, connection) => ScholarshipModel.getScholarshipById(data, connection);
Task.insertScholarship = (data, connection) => ScholarshipModel.insertScholarship(data, connection);
Task.updateScholarshipById = (data, connection) => ScholarshipModel.updateScholarshipById(data, connection);
Task.deleteScholarshipById = (data, connection) => ScholarshipModel.deleteScholarshipById(data, connection);

Task.insertStudentInScholarship = async (data, connection) => {
  try {
    const scholarship_table_uuid = uuidv4();
    const scholarshipObject = {
      scholarship_table_uuid: scholarship_table_uuid,
      scholarship_name: data.scholarship_name,
      scholarship_type: data.scholarship_type,
      school_table_uuid: data.school_table_uuid,
      receive: data.receive,
      amount: data.amount,
      total_amount: data.total_amount,
      grant_date: data.grant_date,
      owner: data.owner,
      description: data.description,
      target: data.target,
      create_by: data.create_by,
    };
    await ScholarshipModel.insertScholarship(scholarshipObject, connection);

    const studentInScholarshipObject = {
      scholarship_table_uuid: scholarship_table_uuid,
      target: data.target,
      create_by: data.create_by,
    };
    await StudentInScholarshipModel.insertStudentInScholarship(studentInScholarshipObject, connection);
  } catch (error) {
    throw error;
  }
};

Task.updateStudentInScholarshipById = async (data, connection) => {
  try {
    const scholarshipObject = {
      scholarship_table_uuid: data.scholarship_table_uuid,
      scholarship_name: data.scholarship_name,
      scholarship_type: data.scholarship_type,
      school_table_uuid: data.school_table_uuid,
      receive: data.receive,
      amount: data.amount,
      total_amount: data.total_amount,
      grant_date: data.grant_date,
      owner: data.owner,
      description: data.description,
      target: data.target,
      update: data.update,
    };
    const studentInScholarshipObject = {
      target: data.target,
      scholarship_table_uuid: data.scholarship_table_uuid,
      update_by: data.update_by,
    };

    const deleteStudentInScholarshipObject = {
      deleteSource: data.deleteSource,
      scholarship_table_uuid: data.scholarship_table_uuid,
    };
    await StudentInScholarshipModel.deleteAllStudentInScholarshipById(deleteStudentInScholarshipObject, connection);
    await ScholarshipModel.updateScholarshipById(scholarshipObject, connection);
    await StudentInScholarshipModel.updateStudentInScholarshipById(studentInScholarshipObject, connection);
  } catch (error) {
    throw error;
  }
};

Task.deleteStudentInScholarshipAllById = async (data, connection) => {
    try {
      const scholarshipObject = {
        scholarship_table_uuid: data.scholarship_table_uuid,
      };
      await ScholarshipModel.deleteScholarshipById(scholarshipObject, connection);
  
      const studentInScholarshipObject = {
        scholarship_table_uuid: data.scholarship_table_uuid,
      };
      await StudentInScholarshipModel.deleteStudentInScholarshipById(studentInScholarshipObject, connection);
    } catch (error) {
      throw error;
    }
  };

module.exports = Task;
