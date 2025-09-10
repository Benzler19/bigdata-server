const db = require("../../configs/db.json");
const { v4: uuidv4 } = require("uuid");
const Task = function (task) {
  this.task = task.task;
  this.status = task.status;
  this.created_at = new Date();
};
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require("../../shared/tools/schoolUUIDHelper");

Task.getExportPP1By = function getExportPP1By(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
  return new Promise((resolve, reject) => {
    let str_year_class = "";
    let srt_check_student_end = "";
    if (data.year_class_table_uuid) {
      str_year_class = `AND tb1.year_class_table_uuid IN (${connection.escape(data.year_class_table_uuid)})`;
    }
    if (data.student_status_end && data.student_status_end != "2") {
      srt_check_student_end = `AND tb1.student_status_end = ${data.student_status_end}`;
    }
    let sql =
      `
            SELECT 
            tb1.*, 
            tb2.house_no, tb2.village_no, tb2.road, tb2.address_description, tb2.province_table_uuid, 
            tb2.distrist_table_uuid, tb2.sub_district_table_uuid,
            tb3.school_name,
            tb3.area,
            tb4.classroom_name,
            tb5.name_th AS provinces_name,
            tb6.name_th AS amphures_name, 
            tb7.name_th AS tambons_name, tb7.zip_code,
            tb8.year_class_name,
            tb4.program,
             IFNULL(
               (SELECT tb6.summary_read_first FROM ${db["base"]}.tb_summary AS tb6
               WHERE tb1.student_table_uuid = tb6.student_table_uuid  COLLATE utf8mb4_general_ci),
               NULL
             ) AS summary_read_first,
             IFNULL(
               (SELECT tb6.summary_read_sec FROM ${db["base"]}.tb_summary AS tb6
               WHERE tb1.student_table_uuid = tb6.student_table_uuid  COLLATE utf8mb4_general_ci),
               NULL
             ) AS summary_read_sec,
             IFNULL(
               (SELECT tb6.summary_read_third FROM ${db["base"]}.tb_summary AS tb6
               WHERE tb1.student_table_uuid = tb6.student_table_uuid  COLLATE utf8mb4_general_ci),
               NULL
             ) AS summary_read_third,
             IFNULL(
               (SELECT tb6.summary_charistic_first FROM ${db["base"]}.tb_summary AS tb6
               WHERE tb1.student_table_uuid = tb6.student_table_uuid  COLLATE utf8mb4_general_ci),
               NULL
             ) AS summary_charistic_first,
             IFNULL(
               (SELECT tb6.summary_charistic_sec FROM ${db["base"]}.tb_summary AS tb6
               WHERE tb1.student_table_uuid = tb6.student_table_uuid  COLLATE utf8mb4_general_ci),
               NULL
             ) AS summary_charistic_sec,
             IFNULL(
               (SELECT tb6.summary_charistic_third FROM ${db["base"]}.tb_summary AS tb6
               WHERE tb1.student_table_uuid = tb6.student_table_uuid  COLLATE utf8mb4_general_ci),
               NULL
             ) AS summary_charistic_third,
             IFNULL(
               (SELECT tb6.summary_activity_first FROM ${db["base"]}.tb_summary AS tb6
               WHERE tb1.student_table_uuid = tb6.student_table_uuid  COLLATE utf8mb4_general_ci),
               NULL
             ) AS summary_activity_first,
             IFNULL(
               (SELECT tb6.summary_activity_sec FROM ${db["base"]}.tb_summary AS tb6
               WHERE tb1.student_table_uuid = tb6.student_table_uuid  COLLATE utf8mb4_general_ci),
               NULL
             ) AS summary_activity_sec,
             IFNULL(
               (SELECT tb6.summary_activity_third FROM ${db["base"]}.tb_summary AS tb6
               WHERE tb1.student_table_uuid = tb6.student_table_uuid  COLLATE utf8mb4_general_ci),
               NULL
             ) AS summary_activity_third,
             IFNULL(
               (SELECT MAX(tb11.number_data) FROM ${db["base"]}.tb_number_pp3 AS tb11
               WHERE tb1.student_table_uuid = tb11.student_table_uuid  COLLATE utf8mb4_general_ci),
               NULL
             ) AS number_data,
             IFNULL(
               (SELECT MAX(tb11.number_no) FROM ${db["base"]}.tb_number_pp3 AS tb11
               WHERE tb1.student_table_uuid = tb11.student_table_uuid  COLLATE utf8mb4_general_ci),
               NULL
             ) AS number_no,
             IFNULL(
               (SELECT MAX(tb11.number_no1) FROM ${db["base"]}.tb_number_pp3 AS tb11
               WHERE tb1.student_table_uuid = tb11.student_table_uuid  COLLATE utf8mb4_general_ci),
               NULL
             ) AS number_no1,
             IFNULL(
               (SELECT MAX(tb11.approve_date) FROM ${db["base"]}.tb_number_pp3 AS tb11
               WHERE tb1.student_table_uuid = tb11.student_table_uuid  COLLATE utf8mb4_general_ci),
               NULL
             ) AS approve_date
            FROM ${db["base"]}.tb_student AS tb1
            LEFT JOIN ${db["base"]}.tb_address AS tb2 ON tb1.address_table_uuid = tb2.address_table_uuid
            LEFT JOIN ${db["base"]}.tb_school AS tb3 ON tb1.school_table_uuid = tb3.school_table_uuid
            LEFT JOIN ${db["base"]}.tb_classroom AS tb4 ON tb1.classroom_table_uuid = tb4.classroom_table_uuid
            LEFT JOIN ${db["base"]}.tb_provinces AS tb5 ON tb2.province_table_uuid = tb5.id
            LEFT JOIN ${db["base"]}.tb_amphures AS tb6 ON tb2.distrist_table_uuid = tb6.id
            LEFT JOIN ${db["base"]}.tb_tambons AS tb7 ON tb2.sub_district_table_uuid = tb7.id
            LEFT JOIN ${db["base"]}.tb_year_class AS tb8 ON tb1.year_class_table_uuid = tb8.year_class_table_uuid
            WHERE 1
            AND tb1.student_status != "5"
            ` +
      str_year_class +
      `
            ` +
      srt_check_student_end +
      `
            ${mTools.getCondition(school_table_uuid)}
            ${mTools.getCheckCondition(check_school_table_uuid)}
            ORDER BY
            tb8.year_class_name ASC,
            tb3.school_name ASC,
            CAST(SUBSTRING_INDEX(tb4.classroom_name, '/', -1) AS SIGNED) ASC,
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

Task.getExportPP2By = function getExportPP2By(data, connection) {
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
            tb4.program,
            (SELECT CONCAT(tb10.title,tb9.first_name," ",tb9.last_name) FROM ${db["base"]}.tb_parent AS tb9 
			LEFT JOIN ${db["base"]}.tb_title AS tb10 ON tb9.title_table_uuid = tb10.title_table_uuid
             WHERE tb9.ref_uuid = tb1.parent_table_uuid
             AND (tb9.parent_type = 1 OR tb9.header = "ข้อมูลบิดา")
             LIMIT 1) AS name_parent_1,
            (SELECT CONCAT(tb10.title,tb9.first_name," ",tb9.last_name) FROM tb_parent AS tb9 
			LEFT JOIN ${db["base"]}.tb_title AS tb10 ON tb9.title_table_uuid = tb10.title_table_uuid
             WHERE tb9.ref_uuid = tb1.parent_table_uuid
             AND (tb9.parent_type = 2 OR tb9.header = "ข้อมูลมารดา")
             LIMIT 1) AS name_parent_2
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

Task.getCheckYearClassBy = function getCheckYearClassBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
  return new Promise((resolve, reject) => {
    var str_school = "";
    if (data.school_table_uuid) {
      str_school = `AND tb1.school_table_uuid = ${connection.escape(data.school_table_uuid)}`;
    }
    let sql =
      `
              SELECT 
              tb1.*,
              tb2.school_name
              FROM ${db["base"]}.tb_year_class AS tb1
              LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid = tb2.school_table_uuid
              WHERE 1 
              ` + str_school + ` 
              ${mTools.getCondition(school_table_uuid)}
              ${mTools.getCheckCondition(check_school_table_uuid)}
              ORDER BY tb1.year_class_name;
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

Task.getGradeStudentBy = function getGradeStudentBy(data, connection) {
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
          (tb3.credit * 2) * 20 AS study_hours, 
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
          ) AS activity_code,
          IFNULL(
            (SELECT tb6.curriculum_table_uuid FROM ${db["base"]}.tb_subject_trans AS tb6
            WHERE tb3.subject_table_uuid = tb6.subject_table_uuid  COLLATE utf8mb4_general_ci
            limit 1
            ),
            NULL
          ) AS curriculum_table_uuid
          FROM ${db["base"]}.tb_student AS tb1
          LEFT JOIN ${db["base"]}.tb_score AS tb2 ON tb1.student_table_uuid = tb2.student_table_uuid COLLATE utf8mb4_general_ci
          LEFT JOIN ${db["base"]}.tb_subject AS tb3 ON tb2.subject_table_uuid = tb3.subject_table_uuid COLLATE utf8mb4_general_ci
          WHERE 1 
          `+ str_student + `
          ORDER BY tb2.academic_year_name ASC,
          tb2.academic_year_term ASC,
          tb3.subject_name ASC,
          tb3.subject_code ASC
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

Task.updateExportStudentStatusBy = function updateExportStudentStatusBy(data, connection) {
  return new Promise((resolve, reject) => {
      let sql = ""
      if(data.studentObject != ""){
        data.studentObject.map((item, index) => {
          sql += `UPDATE ${db["base"]}.tb_student SET 
          student_status = "5"
          WHERE student_table_uuid = ${connection.escape(item.student_table_uuid)};`;
        })
      }
      connection.query(sql, (err, res) => {
          if (err) {
              reject({ data: [], require: false, err: err });
          } else {
              resolve({ data: res, require: true });
          }
      });
  });
};

Task.getCheckCreditCurriculumby = function getCheckCreditCurriculumby(data, connection) {
  return new Promise((resolve, reject) => {
      let sql = ""
      if(data.CheckCreditObject != ""){
        // data.CheckCreditObject.map((item, index) => {
          sql += `         
            SELECT 
            tb1.*,
            tb2.school_name,
            tb3.year_class_name,
            IFNULL((
                SELECT 
                SUM(tb4.credit)
                FROM ${db["base"]}.tb_subject_trans AS tb3
                LEFT JOIN ${db["base"]}.tb_subject AS tb4 ON tb3.subject_table_uuid = tb4.subject_table_uuid
                WHERE tb1.curriculum_table_uuid = tb3.curriculum_table_uuid
                AND tb4.subject_type = "1"
                ),NULL) 
                AS sum_credit,
            IFNULL((
                SELECT 
                SUM(tb4.credit)
                FROM ${db["base"]}.tb_subject_trans AS tb3
                LEFT JOIN ${db["base"]}.tb_subject AS tb4 ON tb3.subject_table_uuid = tb4.subject_table_uuid
                WHERE tb1.curriculum_table_uuid = tb3.curriculum_table_uuid
                AND tb4.subject_type = "2"
                ),NULL) 
                AS sum_credit_detail,
            IFNULL((
                SELECT 
                COUNT(tb4.subject_table_uuid)
                FROM ${db["base"]}.tb_subject_trans AS tb3
                LEFT JOIN ${db["base"]}.tb_subject AS tb4 ON tb3.subject_table_uuid = tb4.subject_table_uuid
                WHERE tb1.curriculum_table_uuid = tb3.curriculum_table_uuid
                ),NULL) 
                AS count_credit
            FROM ${db["base"]}.tb_curriculum AS tb1
            LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid = tb2.school_table_uuid
            LEFT JOIN ${db["base"]}.tb_year_class AS tb3 ON tb1.year_class_table_uuid = tb3.year_class_table_uuid
            WHERE tb1.curriculum_table_uuid IN (${connection.escape(data.CheckCreditObject)});
            `;
        // })
      }
      connection.query(sql, (err, res) => {
          if (err) {
              reject({ data: [], require: false, err: err });
          } else {
              resolve({ data: res, require: true });
          }
      });
  });
};

// OR tb8.year_class_name LIKE "%ป.6%"
// OR tb8.year_class_name LIKE "%ป 6%"
// OR tb8.year_class_name LIKE "%ป6%"
// OR tb8.year_class_name LIKE "%ประถมศึกษาปีที่ 6%"
// OR tb8.year_class_name LIKE "%ประถมศึกษาปีที่6%"
// OR tb8.year_class_name LIKE "%ประถมศึกษาที่ 6%"
// OR tb8.year_class_name LIKE "%ประถมศึกษาที่6%"
// OR tb8.year_class_name LIKE "%ประถมศึกษาปี6%"
// OR tb8.year_class_name LIKE "%ประถมศึกษาปี 6%"
// OR tb8.year_class_name LIKE "%ประถมศึกษา6%"
// OR tb8.year_class_name LIKE "%ประถมศึกษา 6%"

// getCheckYearClassBy
// AND ( tb1.year_class_name LIKE "%ม.3%" OR tb1.year_class_name LIKE "%ม.6%"
// OR tb1.year_class_name LIKE "%ม 3%" OR tb1.year_class_name LIKE "%ม 6%"
// OR tb1.year_class_name LIKE "%ม3%" OR tb1.year_class_name LIKE "%ม6%"
// OR tb1.year_class_name LIKE "%มัธยมศึกษาปีที่ 3%" OR tb1.year_class_name LIKE "%มัธยมศึกษาปีที่ 6%"
// OR tb1.year_class_name LIKE "%มัธยมศึกษาปีที่3%" OR tb1.year_class_name LIKE "%มัธยมศึกษาปีที่6%"
// OR tb1.year_class_name LIKE "%มัธยมศึกษาที่ 3%" OR tb1.year_class_name LIKE "%มัธยมศึกษาที่ 6%"
// OR tb1.year_class_name LIKE "%มัธยมศึกษาที่3%" OR tb1.year_class_name LIKE "%มัธยมศึกษาที่6%"
// OR tb1.year_class_name LIKE "%มัธยมศึกษาปี3%" OR tb1.year_class_name LIKE "%มัธยมศึกษาปี6%"
// OR tb1.year_class_name LIKE "%มัธยมศึกษาปี 3%" OR tb1.year_class_name LIKE "%มัธยมศึกษาปี 6%"
// OR tb1.year_class_name LIKE "%มัธยมศึกษา3%" OR tb1.year_class_name LIKE "%มัธยมศึกษา6%"
// OR tb1.year_class_name LIKE "%มัธยมศึกษา 3%" OR tb1.year_class_name LIKE "%มัธยมศึกษา 6%"
// )

// getCheckYearClassBy
// AND ( tb1.year_class_name LIKE "%ม.3%" OR tb1.year_class_name LIKE "%ม.6%"
// OR tb1.year_class_name LIKE "%ม 3%" OR tb1.year_class_name LIKE "%ม 6%"
// OR tb1.year_class_name LIKE "%ม3%" OR tb1.year_class_name LIKE "%ม6%"
// OR tb1.year_class_name LIKE "%มัธยมศึกษาปีที่ 3%" OR tb1.year_class_name LIKE "%มัธยมศึกษาปีที่ 6%"
// OR tb1.year_class_name LIKE "%มัธยมศึกษาปีที่3%" OR tb1.year_class_name LIKE "%มัธยมศึกษาปีที่6%"
// OR tb1.year_class_name LIKE "%มัธยมศึกษาที่ 3%" OR tb1.year_class_name LIKE "%มัธยมศึกษาที่ 6%"
// OR tb1.year_class_name LIKE "%มัธยมศึกษาที่3%" OR tb1.year_class_name LIKE "%มัธยมศึกษาที่6%"
// OR tb1.year_class_name LIKE "%มัธยมศึกษาปี3%" OR tb1.year_class_name LIKE "%มัธยมศึกษาปี6%"
// OR tb1.year_class_name LIKE "%มัธยมศึกษาปี 3%" OR tb1.year_class_name LIKE "%มัธยมศึกษาปี 6%"
// OR tb1.year_class_name LIKE "%มัธยมศึกษา3%" OR tb1.year_class_name LIKE "%มัธยมศึกษา6%"
// OR tb1.year_class_name LIKE "%มัธยมศึกษา 3%" OR tb1.year_class_name LIKE "%มัธยมศึกษา 6%"
// )

// getExportPP1By
// else {
//   str_year_class = `
//     AND ( tb8.year_class_name LIKE "%ม.3%" OR tb8.year_class_name LIKE "%ม.6%"
//     OR tb8.year_class_name LIKE "%ม 3%" OR tb8.year_class_name LIKE "%ม 6%"
//     OR tb8.year_class_name LIKE "%ม3%" OR tb8.year_class_name LIKE "%ม6%"
//     OR tb8.year_class_name LIKE "%มัธยมศึกษาปีที่ 3%" OR tb8.year_class_name LIKE "%มัธยมศึกษาปีที่ 6%"
//     OR tb8.year_class_name LIKE "%มัธยมศึกษาปีที่3%" OR tb8.year_class_name LIKE "%มัธยมศึกษาปีที่6%"
//     OR tb8.year_class_name LIKE "%มัธยมศึกษาที่ 3%" OR tb8.year_class_name LIKE "%มัธยมศึกษาที่ 6%"
//     OR tb8.year_class_name LIKE "%มัธยมศึกษาที่3%" OR tb8.year_class_name LIKE "%มัธยมศึกษาที่6%"
//     OR tb8.year_class_name LIKE "%มัธยมศึกษาปี3%" OR tb8.year_class_name LIKE "%มัธยมศึกษาปี6%"
//     OR tb8.year_class_name LIKE "%มัธยมศึกษาปี 3%" OR tb8.year_class_name LIKE "%มัธยมศึกษาปี 6%"
//     OR tb8.year_class_name LIKE "%มัธยมศึกษา3%" OR tb8.year_class_name LIKE "%มัธยมศึกษา6%"
//     OR tb8.year_class_name LIKE "%มัธยมศึกษา 3%" OR tb8.year_class_name LIKE "%มัธยมศึกษา 6%"
//     )
//   `;
// }


Task.getReadAnalysisAndCharacteristics = function getReadAnalysisAndCharacteristics(data, connection) {
  return new Promise((resolve, reject) => {
      let str_student = ""
      if (data.student_table_uuid && data.student_table_uuid != "") {
        str_student = `AND tb1.student_table_uuid = 
          ${connection.escape(data.student_table_uuid)}`
      }
      let sql = `
          SELECT
          tb2.read_analysis,
                tb2.characteristics
              FROM ${db["base"]}.tb_student AS tb1
              LEFT JOIN ${db["base"]}.tb_score AS tb2 ON tb1.student_table_uuid = tb2.student_table_uuid COLLATE utf8mb4_general_ci
              WHERE 1
              `+ str_student + `
              ORDER BY tb2.academic_year_name ASC,
              tb2.academic_year_term ASC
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

//pp1
// SELECT 
// tb1.*, 
// tb2.house_no, tb2.village_no, tb2.road, tb2.address_description, tb2.province_table_uuid, 
// tb2.distrist_table_uuid, tb2.sub_district_table_uuid,
// tb3.school_name,
// tb3.area,
// tb4.classroom_name,
// tb5.name_th AS provinces_name,
// tb6.name_th AS amphures_name, 
// tb7.name_th AS tambons_name, tb7.zip_code,
// tb8.year_class_name,
// tb4.program,
// (SELECT CONCAT(tb10.title,tb9.first_name," ",tb9.last_name) FROM ${db["base"]}.tb_parent AS tb9 
// LEFT JOIN ${db["base"]}.tb_title AS tb10 ON tb9.title_table_uuid = tb10.title_table_uuid
//  WHERE tb9.ref_uuid = tb1.parent_table_uuid
//  AND (tb9.parent_type = 1 OR tb9.header = "ข้อมูลบิดา")
//  LIMIT 1) AS name_parent_1,
// (SELECT CONCAT(tb10.title,tb9.first_name," ",tb9.last_name) FROM tb_parent AS tb9 
// LEFT JOIN ${db["base"]}.tb_title AS tb10 ON tb9.title_table_uuid = tb10.title_table_uuid
//  WHERE tb9.ref_uuid = tb1.parent_table_uuid
//  AND (tb9.parent_type = 2 OR tb9.header = "ข้อมูลมารดา")
//  LIMIT 1) AS name_parent_2,
//  IFNULL(
//    (SELECT tb6.summary_read_first FROM ${db["base"]}.tb_summary AS tb6
//    WHERE tb1.student_table_uuid = tb6.student_table_uuid  COLLATE utf8mb4_general_ci),
//    NULL
//  ) AS summary_read_first,
//  IFNULL(
//    (SELECT tb6.summary_read_sec FROM ${db["base"]}.tb_summary AS tb6
//    WHERE tb1.student_table_uuid = tb6.student_table_uuid  COLLATE utf8mb4_general_ci),
//    NULL
//  ) AS summary_read_sec,
//  IFNULL(
//    (SELECT tb6.summary_read_third FROM ${db["base"]}.tb_summary AS tb6
//    WHERE tb1.student_table_uuid = tb6.student_table_uuid  COLLATE utf8mb4_general_ci),
//    NULL
//  ) AS summary_read_third,
//  IFNULL(
//    (SELECT tb6.summary_charistic_first FROM ${db["base"]}.tb_summary AS tb6
//    WHERE tb1.student_table_uuid = tb6.student_table_uuid  COLLATE utf8mb4_general_ci),
//    NULL
//  ) AS summary_charistic_first,
//  IFNULL(
//    (SELECT tb6.summary_charistic_sec FROM ${db["base"]}.tb_summary AS tb6
//    WHERE tb1.student_table_uuid = tb6.student_table_uuid  COLLATE utf8mb4_general_ci),
//    NULL
//  ) AS summary_charistic_sec,
//  IFNULL(
//    (SELECT tb6.summary_charistic_third FROM ${db["base"]}.tb_summary AS tb6
//    WHERE tb1.student_table_uuid = tb6.student_table_uuid  COLLATE utf8mb4_general_ci),
//    NULL
//  ) AS summary_charistic_third,
//  IFNULL(
//    (SELECT tb6.summary_activity_first FROM ${db["base"]}.tb_summary AS tb6
//    WHERE tb1.student_table_uuid = tb6.student_table_uuid  COLLATE utf8mb4_general_ci),
//    NULL
//  ) AS summary_activity_first,
//  IFNULL(
//    (SELECT tb6.summary_activity_sec FROM ${db["base"]}.tb_summary AS tb6
//    WHERE tb1.student_table_uuid = tb6.student_table_uuid  COLLATE utf8mb4_general_ci),
//    NULL
//  ) AS summary_activity_sec,
//  IFNULL(
//    (SELECT tb6.summary_activity_third FROM ${db["base"]}.tb_summary AS tb6
//    WHERE tb1.student_table_uuid = tb6.student_table_uuid  COLLATE utf8mb4_general_ci),
//    NULL
//  ) AS summary_activity_third,
//  IFNULL(
//    (SELECT tb7.number_data FROM ${db["base"]}.tb_number_pp3 AS tb7
//    WHERE tb1.student_table_uuid = tb7.student_table_uuid  COLLATE utf8mb4_general_ci),
//    NULL
//  ) AS number_data,
//  IFNULL(
//    (SELECT tb7.number_no FROM ${db["base"]}.tb_number_pp3 AS tb7
//    WHERE tb1.student_table_uuid = tb7.student_table_uuid  COLLATE utf8mb4_general_ci),
//    NULL
//  ) AS number_no,
//  IFNULL(
//    (SELECT tb7.number_no1 FROM ${db["base"]}.tb_number_pp3 AS tb7
//    WHERE tb1.student_table_uuid = tb7.student_table_uuid  COLLATE utf8mb4_general_ci),
//    NULL
//  ) AS number_no1
// FROM ${db["base"]}.tb_student AS tb1
// LEFT JOIN ${db["base"]}.tb_address AS tb2 ON tb1.address_table_uuid = tb2.address_table_uuid
// LEFT JOIN ${db["base"]}.tb_school AS tb3 ON tb1.school_table_uuid = tb3.school_table_uuid
// LEFT JOIN ${db["base"]}.tb_classroom AS tb4 ON tb1.classroom_table_uuid = tb4.classroom_table_uuid
// LEFT JOIN ${db["base"]}.tb_provinces AS tb5 ON tb2.province_table_uuid = tb5.id
// LEFT JOIN ${db["base"]}.tb_amphures AS tb6 ON tb2.distrist_table_uuid = tb6.id
// LEFT JOIN ${db["base"]}.tb_tambons AS tb7 ON tb2.sub_district_table_uuid = tb7.id
// LEFT JOIN ${db["base"]}.tb_year_class AS tb8 ON tb1.year_class_table_uuid = tb8.year_class_table_uuid
// WHERE 1
// AND tb1.student_status != "5"
// ` +
// str_year_class +
// `
// ${mTools.getCondition(school_table_uuid)}
// ${mTools.getCheckCondition(check_school_table_uuid)}
// ORDER BY
// tb8.year_class_name ASC,
// tb3.school_name ASC,
// CAST(SUBSTRING_INDEX(tb4.classroom_name, '/', -1) AS SIGNED) ASC,
// tb1.student_code ASC
