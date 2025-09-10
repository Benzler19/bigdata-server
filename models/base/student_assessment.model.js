// models/base/school.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require("uuid");
const Task = function (task) {
  this.task = task.task;
  this.status = task.status;
  this.created_at = new Date();
};

Task.getStudentAssessmentBy = function getStudentAssessmentBy(data, connection) {
  return new Promise((resolve, reject) => {
    var str_onet_score = "";
    var str_classroom = "";
    var str_academic_year = "";
    var str_student = ""
    if (data.onet_score_table_uuid) {
      str_onet_score = `AND tb1.onet_score_table_uuid = (${connection.escape(
        data.onet_score_table_uuid
      )})`;
    }
    if (data.classroom_table_uuid && data.classroom_table_uuid != "") {
      str_classroom = `AND tb1.classroom_table_uuid = 
                ${connection.escape(data.classroom_table_uuid)}`;
    }
    if (data.academic_year_table_uuid) {
        str_academic_year = `AND tb1.academic_year_table_uuid = ${connection.escape(
            data.academic_year_table_uuid)}`;
      }
      if (data.student_table_uuid) {
        str_student = `AND tb1.student_table_uuid = ${connection.escape(
            data.student_table_uuid)}`;
      }
    let sql =
      `SELECT tb1.*,tb2.*,tb3.classroom_name,tb4.school_name FROM ${db["base"]}.tb_student_assessment AS tb1 
        LEFT JOIN ${db["base"]}.tb_student AS tb2 ON(tb1.student_table_uuid COLLATE utf8mb4_general_ci = tb2.student_table_uuid)
        LEFT JOIN ${db["base"]}.tb_classroom AS tb3 ON(tb2.classroom_table_uuid = tb3.classroom_table_uuid)
        LEFT JOIN ${db["base"]}.tb_school AS tb4 ON(tb2.school_table_uuid = tb4.school_table_uuid)
         WHERE 1  
        ` +
      str_onet_score +
      str_classroom +
      str_academic_year +
      str_student +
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

Task.getStudentAssessmentId = function getStudentAssessmentId(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT * FROM ${
      db["base"]
    }.tb_student_assessment AS tb WHERE student_assessment_table_uuid = 
        ${connection.escape(data.student_assessment_table_uuid)}`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.insertStudentAssessment = function insertStudentAssessment(data, connection) {
  return new Promise((resolve, reject) => {
    data.forEach((student) => {
      const student_assessment_table_uuid = uuidv4();

      let sql = `INSERT INTO ${db["base"]}.tb_student_assessment 
        (student_assessment_table_uuid, student_table_uuid, school_table_uuid,classroom_table_uuid, attribute_score,ratw_score, is_active, 
            create_date, create_by, academic_year_table_uuid ) 
        VALUES (
            ${connection.escape(student_assessment_table_uuid)},
            ${connection.escape(student.student_table_uuid)},
            ${connection.escape(student.school_table_uuid)},
            ${connection.escape(student.classroom_table_uuid)},
            ${connection.escape(student.attribute_score)},
            ${connection.escape(student.ratw_score)},
            true,
            now(),
            ${connection.escape(student.create_by)},
            ${connection.escape(student.academic_year_table_uuid)}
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

Task.updateStudentAssessmentId = function updateStudentAssessmentId(data, connection) {
  return new Promise((resolve, reject) => {
    data.forEach((student) => {
      let sql = `UPDATE ${db["base"]}.tb_student_assessment SET 
      student_table_uuid = ${connection.escape(student.student_table_uuid)}, 
      school_table_uuid = ${connection.escape(student.school_table_uuid)},
      classroom_table_uuid = ${connection.escape(student.classroom_table_uuid)}, 
      ratw_score = ${connection.escape(student.ratw_score)},
        update_date = now(),
        update_by = ${connection.escape(student.update_by)}
        WHERE student_table_uuid = ${connection.escape(student.student_table_uuid)} AND academic_year_table_uuid = ${connection.escape(student.academic_year_table_uuid)}`;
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

Task.deleteStudentAssessmentId = function deleteStudentAssessmentId(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${
      db["base"]
    }.tb_student_assessment WHERE student_assessment_table_uuid COLLATE utf8mb4_general_ci = ${connection.escape(
      data.student_assessment_table_uuid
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

Task.getStudentAssessmentStudentBy = function getStudentAssessmentStudentBy(data, connection) {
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
