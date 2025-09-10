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

Task.getSubDirectorBy = function getSubDirectorBy(data, connection) {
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
        FROM ${db["base"]}.tb_sub_director AS tb1
        LEFT JOIN ${db["base"]}.tb_academic_year AS tb2 ON tb1.academic_year_start = tb2.academic_year_table_uuid
        LEFT JOIN ${db["base"]}.tb_academic_year AS tb3 ON tb1.academic_year_end = tb3.academic_year_table_uuid
        WHERE 1 
        ` +
      str_school +
      ` 
        ${mTools.getCondition(school_table_uuid)}
        ${mTools.getCheckCondition(check_school_table_uuid)}
        ORDER BY tb1.start_date DESC
        `;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true, eNum: eNum });
      }
    });
  });
};

Task.getSubDirectorByAcademicYear = function getSubDirectorByAcademicYear(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
  const check_academic_year_table_uuid = schoolUUIDHelper.getCheckacAdemicYearUUID();
  let check_year_term = schoolUUIDHelper.getCheckYearTermUUID() || "";
  let year_term = check_year_term ? check_year_term.toString().trim().replace(/'/g, "") : "";
  let [yearFilter, termFilter] = year_term ? year_term.split("/") : ["", ""];
  let endDateCondition = `
(
  (tb2.academic_year_name = ${yearFilter} AND tb2.academic_year_term = ${termFilter})
  OR
  (
    (
      tb2.academic_year_name < ${yearFilter}
      OR
      (tb2.academic_year_name = ${yearFilter} AND tb2.academic_year_term < ${termFilter})
    )
    AND (tb1.end_date = "" OR tb1.end_date IS NULL)
  )
)
`;
  return new Promise((resolve, reject) => {
    let str_school = "";
    let str_academic = "";
    if (data.school_table_uuid) {
      str_school = `AND tb1.school_table_uuid = ${connection.escape(data.school_table_uuid)}`;
    }
    if (check_year_term) {
       str_academic = `
       AND (
         (
         (tb1.academic_year_end IS NOT NULL OR tb1.academic_year_end != "") 
          AND (
           (tb2.academic_year_name < ${yearFilter} OR (tb2.academic_year_name = ${yearFilter} AND tb2.academic_year_term <= ${termFilter}))
           AND
           (tb3.academic_year_name > ${yearFilter} OR (tb3.academic_year_name = ${yearFilter} AND tb3.academic_year_term >= ${termFilter}))
          )
         )
         OR (
          (tb1.academic_year_end IS NULL OR tb1.academic_year_end = "")
          AND (
           (tb2.academic_year_name = ${yearFilter} AND tb2.academic_year_term <= ${termFilter})
           OR (tb2.academic_year_name < ${yearFilter}) AND (tb1.end_date IS NULL OR tb1.end_date = "")
          )
         )
        )
  `;
    } else {
      str_academic = `AND (tb1.end_date = "" OR tb1.end_date IS NULL)`;
    }
    let sql = `
        SELECT 
        tb1.*,
        CONCAT(tb2.academic_year_name, '/', tb2.academic_year_term) AS year_start,
        CONCAT(tb3.academic_year_name, '/', tb3.academic_year_term) AS year_end
        FROM ${db["base"]}.tb_sub_director AS tb1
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
        resolve({ data: res, require: true, eNum: eNum });
      }
    });
  });
};

Task.insertSubDirector = function insertSubDirector(data, connection) {
  const sub_director_table_uuid = uuidv4();
  return new Promise((resolve, reject) => {
    let sql = `INSERT INTO ${db["base"]}.tb_sub_director SET 
        sub_director_table_uuid = ${connection.escape(sub_director_table_uuid)},
        sub_director_name = ${connection.escape(data.sub_director_name)}, 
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

Task.insertMultiSubDirector = function insertMultiSubDirector(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = "";
    data.inputFields?.map((item) => {
      let sub_director_table_uuid = uuidv4();
      sql += `
            INSERT INTO ${db["base"]}.tb_sub_director 
            (
                sub_director_table_uuid, 
                sub_director_name,
                academic_year_start, 
                academic_year_end, 
                start_date,
                end_date,
                school_table_uuid, 
                is_active, 
                create_date, 
                create_by
                ) 
            VALUES (
                ${connection.escape(sub_director_table_uuid)},
                ${connection.escape(item.sub_director_name)}, 
                ${connection.escape(item.academic_year_start)}, 
                ${connection.escape(item.academic_year_end)}, 
                ${connection.escape(item.start_date)}, 
                ${connection.escape(item.end_date)}, 
                ${connection.escape(data.school_table_uuid)}, 
                true,
                now(),
                ${connection.escape(data.create_by)}
                );`;
    });

    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: { insertId: res.insertId }, require: true });
      }
    });
  });
};

Task.updateSubDirectorById = function updateSubDirectorById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_sub_director SET 
        sub_director_name = ${connection.escape(data.sub_director_name)}, 
        academic_year_start = ${connection.escape(data.academic_year_start)}, 
        academic_year_end = ${connection.escape(data.academic_year_end)},
        start_date = ${connection.escape(data.start_date)}, 
        end_date = ${connection.escape(data.end_date)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)},
        school_table_uuid = ${connection.escape(data.school_table_uuid)}
        WHERE sub_director_table_uuid = ${connection.escape(data.sub_director_table_uuid)}`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.deleteSubDirectorById = function deleteSubDirectorById(data, connection) {
  return new Promise((resolve, reject) => {
    let str_school = "";
    let str_sub_director = "";
    if (data.school_table_uuid) {
      str_school = `AND school_table_uuid = ${connection.escape(data.school_table_uuid)}`;
    }
    if (data.sub_director_table_uuid) {
      str_sub_director = `AND sub_director_table_uuid = ${connection.escape(data.sub_director_table_uuid)}`;
    }
    let sql =
      `
            DELETE FROM ${db["base"]}.tb_sub_director 
            WHERE 1 
            ` +
      str_school +
      ` 
            ` +
      str_sub_director +
      ` 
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
