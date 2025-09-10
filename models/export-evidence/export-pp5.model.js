const db = require("../../configs/db.json");
const { v4: uuidv4 } = require("uuid");
const eNum = require("../../enum/enum")
const Task = function (task) {
  this.task = task.task;
  this.status = task.status;
  this.created_at = new Date();
};
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require("../../shared/tools/schoolUUIDHelper");

Task.getExportPP5By = function getExportPP5By(data, connection) {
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
            tb3.area,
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

Task.getCheckTimeSubjectPP5By = function getCheckTimeSubjectPP5By(data, connection) {
  return new Promise((resolve, reject) => {
    let str_subject = "";
    let str_classroom = "";
    let str_year_name = "";
    let str_year_term = "";
    if (data.subject_table_uuid && data.subject_table_uuid !== "") {
      str_subject = `AND tb1.subject_table_uuid = ${connection.escape(data.subject_table_uuid)}`;
    }
    if (data.classroom_table_uuid && data.classroom_table_uuid !== "") {
      str_classroom = `AND tb1.classroom_table_uuid = ${connection.escape(data.classroom_table_uuid)}`;
    }
    if (data.academic_year_name && data.academic_year_name != "" && data.academic_year_name != null) {
      str_year_name = `AND tb1.academic_year_name = 
            ${connection.escape(data.academic_year_name)}`
    }
    if (data.academic_year_term && data.academic_year_term != "" && data.academic_year_term != null) {
      str_year_term = `AND tb1.academic_year_term = 
            ${connection.escape(data.academic_year_term)}`
    }
    let sql =
      `
                SELECT 
                tb1.*,
                tb2.subject_name,
                tb3.classroom_table_uuid,
                tb3.classroom_name
                FROM ${db["base"]}.tb_teacher_time AS tb1
                LEFT JOIN ${db["base"]}.tb_subject AS tb2 ON tb1.subject_table_uuid COLLATE utf8mb4_general_ci = tb2.subject_table_uuid
                LEFT JOIN ${db["base"]}.tb_classroom AS tb3 ON tb1.classroom_table_uuid COLLATE utf8mb4_general_ci = tb3.classroom_table_uuid
                WHERE 1
                ` + str_subject + `
                ` + str_classroom + `
                ` + str_year_name + `
                ` + str_year_term + `
                
                ORDER BY 
                ISNULL(tb1.checkname_day),
                CAST(SUBSTRING_INDEX(tb1.checkname_day, '-', -1) AS SIGNED) ASC
                `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true, eNum: eNum })
      }
    })
  })
}

Task.getCheckTimeSummaryPP5By = function getCheckTimeSummaryPP5By(data, connection) {
return new Promise((resolve, reject) => {
    let str_subject = "";
    let str_classroom = "";
    let str_year_name = "";
    let str_year_term = "";
    if (data.subject_table_uuid && data.subject_table_uuid !== "") {
      str_subject = `AND tb1.subject_table_uuid = ${connection.escape(data.subject_table_uuid)}`;
    }
    if (data.classroom_table_uuid && data.classroom_table_uuid !== "") {
      str_classroom = `AND tb1.classroom_table_uuid = ${connection.escape(data.classroom_table_uuid)}`;
    }
    if (data.academic_year_name && data.academic_year_name != "") {
      str_year_name = `AND tb1.academic_year_name = 
            ${connection.escape(data.academic_year_name)}`
    }
    if (data.academic_year_term && data.academic_year_term != "") {
      str_year_term = `AND tb1.academic_year_term = 
            ${connection.escape(data.academic_year_term)}`
    }
    let sql =
      `
            SELECT 
            JSON_EXTRACT(check_time_data, '$[*].first_name') AS fname,
            JSON_EXTRACT(check_time_data, '$[*].last_name') AS lname,
            JSON_EXTRACT(check_time_data, '$[*].student_table_uuid') AS student_uuid,
            JSON_EXTRACT(check_time_data, '$[*].statusStudent') AS status_std,
            tb1.*,
            tb2.subject_name,
            tb3.classroom_table_uuid,
            tb3.classroom_name
            FROM ${db["base"]}.tb_teacher_time AS tb1
            LEFT JOIN ${db["base"]}.tb_subject AS tb2 ON tb1.subject_table_uuid COLLATE utf8mb4_general_ci = tb2.subject_table_uuid
            LEFT JOIN ${db["base"]}.tb_classroom AS tb3 ON tb1.classroom_table_uuid COLLATE utf8mb4_general_ci = tb3.classroom_table_uuid
            WHERE 1
                ` + str_subject + `
                ` + str_classroom + `
                ` + str_year_name + `
                ` + str_year_term + `
                ORDER BY tb1.create_date ASC
                `;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        const resultArray = res.map((row) => {
          return {
            fname: JSON.parse(row.fname),
            lname: JSON.parse(row.lname),
            student_uuid: JSON.parse(row.student_uuid),
            status_std: JSON.parse(row.status_std),
            tb1_data: row.tb1,
            subject_name: row.subject_name,
            classroom_table_uuid: row.classroom_table_uuid,
            classroom_name: row.classroom_name,
          };
        });
        resolve({ data: resultArray, require: true });
      }
    });
  });
}

module.exports = Task;
