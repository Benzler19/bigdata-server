const db = require("../../configs/db.json");
const { v4: uuidv4 } = require("uuid");
const Task = function (task) {
  this.task = task.task;
  this.status = task.status;
  this.created_at = new Date();
};
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require("../../shared/tools/schoolUUIDHelper");

Task.getExportPP6By = function getExportPP6By(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
  return new Promise((resolve, reject) => {
    let str_year_class = "";
    if (data.year_class_table_uuid) {
      str_year_class = `AND tb1.year_class_table_uuid IN (${connection.escape(data.year_class_table_uuid)})`;
    }
    let sql =
      `
            SELECT 
            tb1.*, 
            COALESCE((SELECT school_name FROM tb_school WHERE ${db['base']}.tb_school.school_table_uuid = tb1.school_table_uuid),NULL) as school_name,
            COALESCE((SELECT classroom_name FROM tb_classroom WHERE ${db['base']}.tb_classroom.classroom_table_uuid = tb1.classroom_table_uuid),NULL) as classroom_name,
            COALESCE((SELECT year_class_name FROM tb_year_class WHERE ${db['base']}.tb_year_class.year_class_table_uuid = tb1.year_class_table_uuid),NULL) as year_class_name
            FROM ${db["base"]}.tb_student AS tb1
            WHERE 1
            ` +
      str_year_class +
      `
            ${mTools.getCondition(school_table_uuid)}
            ${mTools.getCheckCondition(check_school_table_uuid)}
            ORDER BY
            year_class_name ASC,
            school_name ASC,
            CAST(SUBSTRING_INDEX(classroom_name, '/', -1) AS SIGNED) ASC,
            student_code ASC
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


Task.getExportPP6SubjectBy = function getExportPP6SubjectBy(data, connection) {
  return new Promise((resolve, reject) => {
    let str_student = "";
    let str_academic_year = "";
    if (data.student_table_uuid) {
      str_student = `AND tb5.student_table_uuid = ${connection.escape(data.student_table_uuid)}`;
    }
    if (data.academic_year_name && data.academic_year_term) {
      str_academic_year = `AND (tb5.academic_year_name = ${connection.escape(data.academic_year_name)} AND tb5.academic_year_term = ${connection.escape(data.academic_year_term)})`;
    }
   
    let sql =
      `
      SELECT tb1.*,tb2.period_type,tb5.total_score,MAX(read_analysis)read_analysis,MAX(characteristics)characteristics FROM ${db["base"]}.tb_subject AS tb1 
      LEFT JOIN ${db["base"]}.tb_period AS tb2 ON tb1.subject_table_uuid = tb2.subject_table_uuid COLLATE utf8mb4_general_ci
      LEFT JOIN ${db["base"]}.tb_classroom AS tb3 ON tb2.classroom_table_uuid = tb3.classroom_table_uuid
      LEFT JOIN ${db["base"]}.tb_student AS tb4 ON tb3.classroom_table_uuid = tb4.classroom_table_uuid 
      LEFT JOIN ${db["base"]}.tb_score AS tb5 ON tb1.subject_table_uuid COLLATE utf8mb4_general_ci = tb5.subject_table_uuid
      LEFT JOIN ${db["base"]}.tb_academic_year AS tb6 ON (tb5.academic_year_name COLLATE utf8mb4_general_ci = tb6.academic_year_name COLLATE utf8mb4_general_ci AND tb5.academic_year_term COLLATE utf8mb4_general_ci = tb6.academic_year_term COLLATE utf8mb4_general_ci)
      WHERE 1
      ${str_student}
      ${str_academic_year}
      GROUP BY tb1.subject_table_uuid , tb2.period_type, tb5.total_score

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

Task.getExportPP6ClassRoomSubjectBy = function getExportPP6ClassRoomSubjectBy(data, connection) {
  return new Promise((resolve, reject) => {
    let str_student = "";
    let str_academic_year = "";
    if (data.student_table_uuid) {
      str_student = `AND tb5.student_table_uuid = ${connection.escape(data.student_table_uuid)}`;
    }
    if (data.academic_year_name && data.academic_year_term) {
      str_academic_year = `AND (tb1.academic_year_name = ${connection.escape(data.academic_year_name)} AND tb1.academic_year_term = ${connection.escape(data.academic_year_term)})`;
    }
   
    let sql =
      `
      SELECT tb2.*,MAX(tb1.total_score) AS max_score,MIN(tb1.total_score) AS min_score, AVG(tb1.total_score) AS avg_score, tb3.period_type
      FROM ${db["base"]}.tb_score AS tb1 
      LEFT JOIN ${db["base"]}.tb_subject AS tb2 ON tb1.subject_table_uuid COLLATE utf8mb4_general_ci = tb2.subject_table_uuid COLLATE utf8mb4_general_ci
      LEFT JOIN ${db["base"]}.tb_period AS tb3 ON tb1.subject_table_uuid = tb3.subject_table_uuid COLLATE utf8mb4_general_ci
      LEFT JOIN ${db["base"]}.tb_classroom AS tb4 ON tb3.classroom_table_uuid = tb4.classroom_table_uuid
      LEFT JOIN ${db["base"]}.tb_student AS tb5 ON tb4.classroom_table_uuid = tb5.classroom_table_uuid 
      WHERE 1  ` +
      str_student
      +
      str_academic_year 
      + `
      AND tb3.period_type = 1
      GROUP BY tb2.subject_table_uuid,tb3.period_type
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


Task.getExportPP6PeriodType2 = function getExportPP6PeriodType2(data, connection) {
  return new Promise((resolve, reject) => {
    let str_student = "";
    let str_academic_year = "";
    if (data.student_table_uuid) {
      str_student = `AND tb1.student_table_uuid = ${connection.escape(data.student_table_uuid)}`;
    }
    if (data.academic_year_name && data.academic_year_term) {
      str_academic_year = `AND (tb1.academic_year_name = ${connection.escape(data.academic_year_name)} AND tb1.academic_year_term = ${connection.escape(data.academic_year_term)})`;
    }
   
    let sql =
      `
      SELECT tb1.*,tb2.activity_name FROM ${db["base"]}.tb_score AS tb1
      left JOIN ${db["base"]}.tb_activity AS tb2 ON tb1.subject_table_uuid COLLATE utf8mb4_general_ci = tb2.activity_table_uuid
      where 1  ` +
      str_student
      +
      str_academic_year 
      + `
       AND period_type = 2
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
