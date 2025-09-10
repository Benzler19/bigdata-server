// models/base/school.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require("uuid");
const Task = function (task) {
  this.task = task.task;
  this.status = task.status;
  this.created_at = new Date();
};

Task.getOnetScoreBy = function getOnetScoreBy(data, connection) {
  return new Promise((resolve, reject) => {
    var str_onet_score = "";
    var str_classroom = "";

    if (data.onet_score_table_uuid) {
      str_onet_score = `AND tb1.onet_score_table_uuid = (${connection.escape(
        data.onet_score_table_uuid
      )})`;
    }
    if (data.classroom_table_uuid && data.classroom_table_uuid != "") {
      str_classroom = `AND tb1.classroom_table_uuid = 
                ${connection.escape(data.classroom_table_uuid)}`;
    }
    let sql =
      `SELECT tb1.*,tb2.first_name,tb2.last_name FROM ${db["base"]}.tb_onet_score AS tb1 
        LEFT JOIN ${db["base"]}.tb_student AS tb2 ON(tb1.student_table_uuid COLLATE utf8mb4_general_ci = tb2.student_table_uuid)
         WHERE 1  
        ` +
      str_onet_score +
      str_classroom +
      `
        ORDER BY tb1.student_table_uuid ASC`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.getOnetScoreId = function getOnetScoreId(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT * FROM ${
      db["base"]
    }.tb_onet_score AS tb WHERE onet_score_table_uuid = 
        ${connection.escape(data.onet_score_table_uuid)}`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.insertOnetScore = function insertOnetScore(data, connection) {
  return new Promise((resolve, reject) => {
    data.forEach((student) => {
      const onet_score_table_uuid = uuidv4();

      let sql = `INSERT INTO ${db["base"]}.tb_onet_score 
        (onet_score_table_uuid, school_table_uuid, classroom_table_uuid,student_table_uuid, onet_score, is_active, 
            create_date, create_by ) 
        VALUES (
            ${connection.escape(onet_score_table_uuid)},
            ${connection.escape(student.school_table_uuid)},
            ${connection.escape(student.classroom_table_uuid)},
            ${connection.escape(student.student_table_uuid)},
            ${connection.escape(student.onet_score)},
            true,
            now(),
            ${connection.escape(student.create_by)}
            )`;
      connection.query(sql, (err, res) => {
        if (err) {
          reject({ data: [], require: false, err: err });
        } else {
          resolve({ data: { insertId: res.insertId }, require: true });
        }
      });
    });
  });
};

Task.updateOnetScoreId = function updateOnetScoreId(data, connection) {
  return new Promise((resolve, reject) => {
    data.forEach((student) => {
      let sql = `UPDATE ${db["base"]}.tb_onet_score SET 
        school_table_uuid = ${connection.escape(student.school_table_uuid)}, 
        classroom_table_uuid = ${connection.escape(
          student.classroom_table_uuid
        )},
        student_table_uuid = ${connection.escape(student.student_table_uuid)}, 
        onet_score = ${connection.escape(student.onet_score)},
        update_date = now(),
        update_by = ${connection.escape(student.update_by)}
        WHERE student_table_uuid = ${connection.escape(
          student.student_table_uuid
        )}`;
      connection.query(sql, (err, res) => {
        if (err) {
          reject({ data: [], require: false, err: err });
        } else {
          resolve({ data: res, require: true });
        }
      });
    });
  });
};

Task.deleteOnetScoreId = function deleteOnetScoreId(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${
      db["base"]
    }.tb_onet_score WHERE onet_score_table_uuid COLLATE utf8mb4_general_ci = ${connection.escape(
      data.onet_score_table_uuid
    )}`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.getOnetScoreStudentBy = function getOnetScoreStudentBy(data, connection) {
  return new Promise((resolve, reject) => {
    let str_classroom = "";
    if (data.classroom_table_uuid && data.classroom_table_uuid != "") {
      str_classroom = `AND tb1.classroom_table_uuid = 
              ${connection.escape(data.classroom_table_uuid)}`;
    }
    let sql =
      `
                      SELECT 
                      tb1.*,
                      tb2.classroom_name,
                      tb2.school_table_uuid
                      FROM ${db["base"]}.tb_student AS tb1
                      LEFT JOIN ${db["base"]}.tb_classroom AS tb2 ON tb1.classroom_table_uuid  = tb2.classroom_table_uuid
                      WHERE 1
                      ` +
      str_classroom +
      `
                      ORDER BY tb1.student_table_uuid ASC
         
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

module.exports = Task;
