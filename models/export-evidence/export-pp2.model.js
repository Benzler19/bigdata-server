const db = require("../../configs/db.json");
const { v4: uuidv4 } = require("uuid");
const Task = function (task) {
  this.task = task.task;
  this.status = task.status;
  this.created_at = new Date();
};
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require("../../shared/tools/schoolUUIDHelper");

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
            tb3.school_name,
            tb3.director,
            tb3.area,
            COALESCE((SELECT classroom_name FROM ${db['base']}.tb_classroom WHERE tb_classroom.classroom_table_uuid = tb1.classroom_table_uuid),NULL) as classroom_name,
            COALESCE((SELECT year_class_name FROM ${db['base']}.tb_year_class WHERE tb_year_class.year_class_table_uuid = tb1.year_class_table_uuid),NULL) as year_class_name,
            COALESCE((SELECT number_no FROM ${db['base']}.tb_number_pp3 as pp3 WHERE pp3.student_table_uuid = tb1.student_table_uuid COLLATE utf8mb4_0900_ai_ci limit 1 ),null) as number_no,
            COALESCE((SELECT approve_date FROM ${db['base']}.tb_number_pp3 as pp3 WHERE pp3.student_table_uuid = tb1.student_table_uuid COLLATE utf8mb4_0900_ai_ci limit 1 ),null) as approve_date
            FROM ${db["base"]}.tb_student AS tb1
            LEFT JOIN ${db["base"]}.tb_school AS tb3 ON tb1.school_table_uuid = tb3.school_table_uuid
            WHERE 1
            ${str_year_class}
            ${mTools.getCondition(school_table_uuid)}
            ${mTools.getCheckCondition(check_school_table_uuid)}
            ORDER BY
            year_class_name ASC,
            school_name ASC,
            CAST(SUBSTRING_INDEX(classroom_name, '/', -1) AS SIGNED) ASC,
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
