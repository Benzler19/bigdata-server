const db = require("../../configs/db.json");
const { v4: uuidv4 } = require("uuid");
const Task = function (task) {
  this.task = task.task;
  this.status = task.status;
  this.created_at = new Date();
};
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require("../../shared/tools/schoolUUIDHelper");

Task.getExportPP3By = function getExportPP3By(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
  return new Promise((resolve, reject) => {
    let str_year_class = "";
    let str_classroom = "";
    if (data.year_class_table_uuid) {
      str_year_class = `AND tb1.year_class_table_uuid IN (${connection.escape(data.year_class_table_uuid)})`;
    }
    if (data.classroom_table_uuid) {
      str_classroom = `AND tb1.classroom_table_uuid IN (${connection.escape(data.classroom_table_uuid)})`;
    }
    let sql =
      `
            SELECT 
            tb1.*, 
            school.school_name,
            classroom.classroom_name,
            year_class.year_class_name,
            pp3.number_no,
            pp3.number_no1,
            pp3.number_data,
            CONCAT(title_parent_1.title, parent_1.first_name, " ", parent_1.last_name) AS name_parent_1,
            CONCAT(title_parent_2.title, parent_2.first_name, " ", parent_2.last_name) AS name_parent_2
            FROM ${db["base"]}.tb_student AS tb1
            LEFT JOIN
                ${db["base"]}.tb_school AS school ON school.school_table_uuid = tb1.school_table_uuid
            LEFT JOIN
                ${db["base"]}.tb_classroom AS classroom ON classroom.classroom_table_uuid = tb1.classroom_table_uuid
            LEFT JOIN
                ${db["base"]}.tb_year_class AS year_class ON year_class.year_class_table_uuid = tb1.year_class_table_uuid
            LEFT JOIN
                ${db["base"]}.tb_number_pp3 AS pp3 ON pp3.student_table_uuid COLLATE utf8mb4_0900_ai_ci= tb1.student_table_uuid
            LEFT JOIN
                (
                  SELECT
                      ref_uuid,
                      MAX(first_name) AS first_name,
                      MAX(last_name) AS last_name,
                      MAX(title_table_uuid) AS title_table_uuid
                  FROM
                  ${db["base"]}.tb_parent
                  WHERE
                      parent_type = 1
                  GROUP BY
                      ref_uuid
              ) AS parent_1 ON parent_1.ref_uuid = tb1.parent_table_uuid
            LEFT JOIN
              (
                SELECT
                    ref_uuid,
                    MAX(first_name) AS first_name,
                    MAX(last_name) AS last_name,
                    MAX(title_table_uuid) AS title_table_uuid
                FROM
                ${db["base"]}.tb_parent
                WHERE
                    parent_type = 2
                GROUP BY
                    ref_uuid
            ) AS parent_2 ON parent_2.ref_uuid = tb1.parent_table_uuid
            LEFT JOIN
                ${db["base"]}.tb_title AS title_parent_1 ON title_parent_1.title_table_uuid = parent_1.title_table_uuid
            LEFT JOIN
                ${db["base"]}.tb_title AS title_parent_2 ON title_parent_2.title_table_uuid = parent_2.title_table_uuid
            WHERE 1
            ` + str_year_class + `
            ` + str_classroom + `
            ${mTools.getCondition(school_table_uuid)}
            ${mTools.getCheckCondition(check_school_table_uuid)}
            GROUP BY
              tb1.student_table_uuid,
              school.school_name,
              classroom.classroom_name,
              year_class.year_class_name,
              pp3.number_no,
              pp3.number_no1,
              pp3.number_data,
              name_parent_1,
              name_parent_2
              HAVING
              COUNT(*) > 0
            ORDER BY
            year_class_name ASC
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

Task.updateExportPP3StudentStatusBy = function updateExportPP3StudentStatusBy(data, connection) {
  return new Promise((resolve, reject) => {
      let sql = ""
      if(data.studentObject != ""){
        data.studentObject.map((item, index) => {
          sql += `UPDATE ${db["base"]}.tb_student SET 
          student_status_end = "1"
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

module.exports = Task;
