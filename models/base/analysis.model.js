// models/base/analysis.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper');
Task.getAnalysisBy = function getAnalysisBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
  return new Promise((resolve, reject) => {
    var str_school = ""
    if (data.school_table_uuid) {
      str_school = `AND tb2.school_table_uuid = (${connection.escape(data.school_table_uuid)})`
    }
    let sql = `
              SELECT 
              tb1.*,
              tb2.school_name,
              tb3.year_class_name
              FROM ${db["base"]}.tb_analysis AS tb1
              LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid COLLATE utf8mb4_general_ci = tb2.school_table_uuid
              LEFT JOIN ${db["base"]}.tb_year_class AS tb3 ON tb1.year_class_table_uuid COLLATE utf8mb4_general_ci = tb3.year_class_table_uuid
              WHERE 1
              `+ str_school + `
              ${mTools.getCondition(school_table_uuid)}
              ${mTools.getCheckCondition(check_school_table_uuid)}
              `;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};



Task.getAnalysisById = function getAnalysisById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT * FROM ${db["base"]}.tb_analysis AS tb WHERE analysis_table_uuid = 
        ${connection.escape(data.analysis_table_uuid)}`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.insertAnalysis = function insertAnalysis(data, connection) {
  return new Promise((resolve, reject) => {
    const analysis_table_uuid = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_analysis 
        (analysis_table_uuid, analysis_name, school_table_uuid, year_class_table_uuid, analysis_status, detail, is_active, create_date, create_by) 
        VALUES (
            ${connection.escape(analysis_table_uuid)},
            ${connection.escape(data.analysis_name)}, 
            ${connection.escape(data.school_table_uuid)},
            ${connection.escape(data.year_class_table_uuid)},
            ${connection.escape(data.analysis_status)},
            ${connection.escape(data.detail)},
            true,
            now(),
            ${connection.escape(data.create_by)}
            )`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: { insertId: res.insertId }, require: true });
      }
    });
  });
};

Task.updateAnalysisById = function updateAnalysisById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_analysis SET 
    analysis_name = ${connection.escape(data.analysis_name)}, 
    school_table_uuid = ${connection.escape(data.school_table_uuid)}, 
    year_class_table_uuid = ${connection.escape(data.year_class_table_uuid)}, 
    analysis_status = ${connection.escape(data.analysis_status)}, 
    detail = ${connection.escape(data.detail)},
    update_date = now(),
    update_by = ${connection.escape(data.update_by)}
    WHERE analysis_table_uuid = ${connection.escape(data.analysis_table_uuid)}
    `;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};


Task.deleteAnalysisById = function deleteAnalysisById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_analysis WHERE analysis_table_uuid = ${connection.escape(data.analysis_table_uuid)}`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

module.exports = Task;

