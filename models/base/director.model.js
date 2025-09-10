// models/base/year_class.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require("uuid");
const eNum = require("../../enum/enum");

const Task = function (task) {
  this.task = task.task;
  this.status = task.status;
  this.created_at = new Date();
};
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require("../../shared/tools/schoolUUIDHelper");

Task.getDirectorBy = function getDirectorBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
  return new Promise((resolve, reject) => {
    let str_school = "";
    if (data.school_table_uuid) {
      str_school = `AND tb1.school_table_uuid = ${connection.escape(data.school_table_uuid)}`;
    }
    let sql =
      `
        SELECT 
        tb1.*,
        CONCAT(tb2.academic_year_name, '/', tb2.academic_year_term) AS year_start,
        CONCAT(tb3.academic_year_name, '/', tb3.academic_year_term) AS year_end
        FROM ${db["base"]}.tb_director AS tb1
        LEFT JOIN ${db["base"]}.tb_academic_year AS tb2 ON tb1.academic_year_start = tb2.academic_year_table_uuid
        LEFT JOIN ${db["base"]}.tb_academic_year AS tb3 ON tb1.academic_year_end = tb3.academic_year_table_uuid
        WHERE 1 
        ` +
      str_school +
      ` 
        ${mTools.getCondition(school_table_uuid)}
        ${mTools.getCheckCondition(check_school_table_uuid)}
        ORDER BY tb1.start_date DESC`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true, eNum: eNum });
      }
    });
  });
};

Task.getDirectorByAcademicYear = function getDirectorByAcademicYear(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
  const check_academic_year_table_uuid = schoolUUIDHelper.getCheckacAdemicYearUUID();
  let check_year_term = schoolUUIDHelper.getCheckYearTermUUID() || "";
  let year_term = check_year_term ? check_year_term.toString().trim().replace(/'/g, "") : "";
  let [yearFilter, termFilter] = year_term ? year_term.split("/") : ["", ""];
  return new Promise((resolve, reject) => {
    let str_school = "";
    let str_academic = "";
    if (data.school_table_uuid) {
      str_school = `AND tb1.school_table_uuid = ${connection.escape(data.school_table_uuid)}`;
    }
    if (check_year_term) {
      str_academic = `AND ((tb2.academic_year_name = ${yearFilter} AND tb2.academic_year_term <= ${termFilter}) OR (tb2.academic_year_name < ${yearFilter}))`;
    }
    let sql = `
        SELECT 
        tb1.*,
        CONCAT(tb2.academic_year_name, '/', tb2.academic_year_term) AS year_start,
        CONCAT(tb3.academic_year_name, '/', tb3.academic_year_term) AS year_end
        FROM ${db["base"]}.tb_director AS tb1
        LEFT JOIN ${db["base"]}.tb_academic_year AS tb2 ON tb1.academic_year_start = tb2.academic_year_table_uuid
        LEFT JOIN ${db["base"]}.tb_academic_year AS tb3 ON tb1.academic_year_end = tb3.academic_year_table_uuid
        WHERE 1 
        ${str_school}
        ${str_academic}
        ${mTools.getCondition(school_table_uuid)}
        ${mTools.getCheckCondition(check_school_table_uuid)}
        ORDER BY tb2.academic_year_name ASC, tb2.academic_year_term ASC, tb1.start_date ASC`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.insertDirector = function insertDirector(data, connection) {
  const director_table_uuid = uuidv4();
  return new Promise((resolve, reject) => {
    let sql = `INSERT INTO ${db["base"]}.tb_director SET 
        director_table_uuid = ${connection.escape(director_table_uuid)},
        director_name = ${connection.escape(data.director_name)}, 
        academic_year_start = ${connection.escape(data.academic_year_start)}, 
        academic_year_end = ${connection.escape(data.academic_year_end)}, 
        start_date = ${connection.escape(data.start_date)}, 
        end_date = ${connection.escape(data.end_date)}, 
        create_date = now(),
        create_by = ${connection.escape(data.create_by)},
        school_table_uuid = ${connection.escape(data.school_table_uuid)},
        is_active = true`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.updateDirectorById = function updateDirectorById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_director SET 
        director_name = ${connection.escape(data.director_name)}, 
        academic_year_start = ${connection.escape(data.academic_year_start)}, 
        academic_year_end = ${connection.escape(data.academic_year_end)}, 
        start_date = ${connection.escape(data.start_date)}, 
        end_date = ${connection.escape(data.end_date)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)},
        school_table_uuid = ${connection.escape(data.school_table_uuid)}
        WHERE director_table_uuid = ${connection.escape(data.director_table_uuid)}`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.deleteDirectorById = function deleteDirectorById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_director WHERE director_table_uuid = ${connection.escape(data.director_table_uuid)}`;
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
