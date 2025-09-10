const db = require("../../configs/db.json");
const { v4: uuidv4 } = require("uuid");
const Task = function (task) {
  this.task = task.task;
  this.status = task.status;
  this.created_at = new Date();
};
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require("../../shared/tools/schoolUUIDHelper");

Task.getExportPP7By = function getExportPP7By(data, connection) {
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
            tb2.house_no, tb2.village_no, tb2.road, tb2.address_description, tb2.province_table_uuid, 
            tb2.distrist_table_uuid, tb2.sub_district_table_uuid,
            tb3.school_name,
            tb4.classroom_name,
            tb5.name_th AS provinces_name,
            tb6.name_th AS amphures_name, 
            tb7.name_th AS tambons_name, tb7.zip_code,
            tb8.year_class_name,
            tb4.program
            FROM ${db["base"]}.tb_student AS tb1
            LEFT JOIN ${db["base"]}.tb_address AS tb2 ON tb1.address_table_uuid = tb2.address_table_uuid
            LEFT JOIN ${db["base"]}.tb_school AS tb3 ON tb1.school_table_uuid = tb3.school_table_uuid
            LEFT JOIN ${db["base"]}.tb_classroom AS tb4 ON tb1.classroom_table_uuid = tb4.classroom_table_uuid
            LEFT JOIN ${db["base"]}.tb_provinces AS tb5 ON tb2.province_table_uuid = tb5.id
            LEFT JOIN ${db["base"]}.tb_amphures AS tb6 ON tb2.distrist_table_uuid = tb6.id
            LEFT JOIN ${db["base"]}.tb_tambons AS tb7 ON tb2.sub_district_table_uuid = tb7.id
            LEFT JOIN ${db["base"]}.tb_year_class AS tb8 ON tb1.year_class_table_uuid = tb8.year_class_table_uuid
            WHERE 1
            ` +
      str_year_class +
      `
            ${mTools.getCondition(school_table_uuid)}
            ${mTools.getCheckCondition(check_school_table_uuid)}
            ORDER BY
            tb3.school_name ASC,
            tb8.year_class_name ASC,
            CAST(SUBSTRING_INDEX(tb4.classroom_name, '/', -1) AS SIGNED) ASC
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

Task.getGradeStudentPP7By = function getGradeStudentPP7By(data, connection) {
  return new Promise((resolve, reject) => {
      let str_student = ""
      if (data.student_table_uuid && data.student_table_uuid != "") {
        str_student = `AND tb1.student_table_uuid = 
          ${connection.escape(data.student_table_uuid)}`
      }
      let sql = `
          SELECT 
          tb1.*,
          tb2.total_score,
          tb2.academic_year_name,
          tb2.academic_year_term,
          tb2.period_type,
          tb3.subject_name,
          tb3.subject_code,
          tb3.subject_type,
          tb3.subject_table_uuid,
          tb3.credit,
          IFNULL(
            (SELECT tb4.learning_sub_group_name FROM ${db["base"]}.tb_learning_sub_group AS tb4
            WHERE tb3.learning_sub_group_table_uuid = tb4.learning_sub_group_table_uuid),
            NULL
          ) AS learning_sub_group_name,
          IFNULL(
            (SELECT tb4.learning_sub_group_table_uuid FROM ${db["base"]}.tb_learning_sub_group AS tb4
            WHERE tb3.learning_sub_group_table_uuid = tb4.learning_sub_group_table_uuid),
            NULL
          ) AS learning_sub_group_table_uuid,
          IFNULL(
            (SELECT tb5.hr_amount FROM ${db["base"]}.tb_activity AS tb5
            WHERE tb2.subject_table_uuid = tb5.activity_table_uuid  COLLATE utf8mb4_general_ci),
            NULL
          ) AS hr_amount,
          IFNULL(
            (SELECT tb5.activity_table_uuid FROM ${db["base"]}.tb_activity AS tb5
            WHERE tb2.subject_table_uuid = tb5.activity_table_uuid  COLLATE utf8mb4_general_ci),
            NULL
          ) AS activity_table_uuid,
          IFNULL(
            (SELECT tb5.activity_name FROM ${db["base"]}.tb_activity AS tb5
            WHERE tb2.subject_table_uuid = tb5.activity_table_uuid  COLLATE utf8mb4_general_ci),
            NULL
          ) AS activity_name,
          IFNULL(
            (SELECT tb5.activity_type FROM ${db["base"]}.tb_activity AS tb5
            WHERE tb2.subject_table_uuid = tb5.activity_table_uuid  COLLATE utf8mb4_general_ci),
            NULL
          ) AS activity_type,
          IFNULL(
            (SELECT tb5.activity_code FROM ${db["base"]}.tb_activity AS tb5
            WHERE tb2.subject_table_uuid = tb5.activity_table_uuid  COLLATE utf8mb4_general_ci),
            NULL
          ) AS activity_code
          FROM ${db["base"]}.tb_student AS tb1
          LEFT JOIN ${db["base"]}.tb_score AS tb2 ON tb1.student_table_uuid = tb2.student_table_uuid COLLATE utf8mb4_general_ci
          LEFT JOIN ${db["base"]}.tb_subject AS tb3 ON tb2.subject_table_uuid = tb3.subject_table_uuid COLLATE utf8mb4_general_ci
          WHERE 1 
          `+ str_student + `
          ORDER BY
          tb1.student_code ASC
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
