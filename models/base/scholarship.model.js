const db = require("../../configs/db.json");
const { v4: uuidv4 } = require("uuid");
const Task = function (task) {
  this.task = task.task;
  this.status = task.status;
  this.created_at = new Date();
};
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require("../../shared/tools/schoolUUIDHelper");
Task.getScholarshipBy = function getScholarshipBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
  return new Promise((resolve, reject) => {
    var str_uuids = ""
    var str_uuids_school = ""
    if (data.uuids) {
      str_uuids = `AND tb1.scholarship_table_uuid IN (${data.uuids
        .map((id) => connection.escape(id))
        .join(", ")})`
    }
    if (data.uuids_school) {
        str_uuids_school = `AND tb1.school_table_uuid = "${data.uuids_school}"`
      }
    let sql =
      `
        SELECT 
        tb1.*,
        tb2.school_name
        FROM ${db["base"]}.tb_scholarship AS tb1 
        LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid = tb2.school_table_uuid COLLATE utf8mb4_0900_ai_ci
        WHERE 1  
        ` +
      str_uuids +
      str_uuids_school +
      ` 
      
        ${mTools.getCondition(school_table_uuid)}
        ${mTools.getCheckCondition(check_school_table_uuid)}
        ORDER BY tb2.school_name ASC
        `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
};

Task.getScholarshipById = function getScholarshipById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT * FROM ${db["base"]}.tb_scholarship AS tb WHERE scholarship_table_uuid = ${connection.escape(data.scholarship_table_uuid)}`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.insertScholarship = function insertScholarship(data, connection) {
  return new Promise((resolve, reject) => {
    // const scholarship_table_uuid = uuidv4();
    let sql = `INSERT INTO ${db["base"]}.tb_scholarship
          (
            scholarship_table_uuid, scholarship_name, scholarship_type, school_table_uuid,
            receive, amount, total_amount, grant_date, owner, description, is_active, create_date, create_by
          ) 
          VALUES (
              ${connection.escape(data.scholarship_table_uuid)},
              ${connection.escape(data.scholarship_name)},
              ${connection.escape(data.scholarship_type)},
              ${connection.escape(data.school_table_uuid)},
              ${connection.escape(data.receive)},
              ${connection.escape(data.amount)},
              ${connection.escape(data.total_amount)},
              ${connection.escape(data.grant_date)},
              ${connection.escape(data.owner)},
              ${connection.escape(data.description)},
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

Task.updateScholarshipById = function updateScholarshipById(data, connection) {
    return new Promise((resolve, reject) => {
      let sql = `UPDATE ${db["base"]}.tb_scholarship SET 
          scholarship_name = ${connection.escape(data.scholarship_name)},
          scholarship_type = ${connection.escape(data.scholarship_type)},
          school_table_uuid = ${connection.escape(data.school_table_uuid)},
          receive = ${connection.escape(data.receive)},
          amount = ${connection.escape(data.amount)},
          total_amount = ${connection.escape(data.total_amount)},
          grant_date = ${connection.escape(data.grant_date)},
          owner = ${connection.escape(data.owner)},       
          description = ${connection.escape(data.description)},                
          update_date = now(),
          update_by = ${connection.escape(data.update_by)}
          WHERE scholarship_table_uuid = ${connection.escape(data.scholarship_table_uuid)}
          `
      connection.query(sql, (err, res) => {
        if (err) {
          reject({ data: [], require: false, err: err })
        } else {
          resolve({ data: res, require: true })
        }
      })
    })
  }

  Task.deleteScholarshipById = function deleteScholarshipById(data, connection) {
    return new Promise((resolve, reject) => {
      let sql = `DELETE FROM ${
        db["base"]
      }.tb_scholarship WHERE scholarship_table_uuid = ${connection.escape(
        data.scholarship_table_uuid
      )}`
      connection.query(sql, (err, res) => {
        if (err) {
          reject({ data: [], require: false, err: err })
        } else {
          resolve({ data: res, require: true })
        }
      })
    })
  }
  
  module.exports = Task
  