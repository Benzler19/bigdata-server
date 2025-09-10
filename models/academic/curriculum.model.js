// Models/base/curriculum.model.js

const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")
const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools")
const schoolUUIDHelper = require("../../shared/tools/schoolUUIDHelper")

Task.getCurriculumBy = function getCurriculumBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  let check_year_term = schoolUUIDHelper.getCheckYearTermUUID()
  check_year_term = check_year_term.trim().replace(/'/g, "");

  const [yearFilter, termFilter] = check_year_term.split("/");
  return new Promise((resolve, reject) => {
    var str_uuids = ""
    let str_year_term = ""
    var condition = ""
    if (data.uuids) {
      str_uuids = `AND tb1.curriculum_table_uuid IN (${data.uuids
        .map((id) => connection.escape(id))
        .join(", ")})`
    }
    if(check_year_term){
      const year_term = check_year_term.substring(5, 1)
      str_year_term = `AND tb1.curriculum_year IN (${yearFilter}) AND tb1.term IN (${termFilter})`
    }
    if(data.school_in){
      condition = `AND tb1.curriculum_table_uuid IN (${connection.escape(data.school_in)})`
    }
    let sql =
      `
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
                    ),NULL) 
                    AS sum_credit,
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
                where 1 
                ` + str_uuids + `
                ` + str_year_term + `
                ` + condition + `
                ${mTools.getCondition(school_table_uuid)}
                        ${mTools.getCheckCondition(check_school_table_uuid)}
                ORDER BY tb1.curriculum_year DESC
                ;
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

Task.getCurriculumById = function getCurriculumById(data, connection) {
  return new Promise((resolve, reject) => {
    let condition = ''
    let sql = `
                SELECT 
                tb1.*,
                tb2.school_name,
                IFNULL((
                    SELECT 
                    SUM(tb4.credit)
                    FROM ${db["base"]}.tb_subject_trans AS tb3
                    LEFT JOIN ${
                      db["base"]
                    }.tb_subject AS tb4 ON tb3.subject_table_uuid = tb4.subject_table_uuid
                    WHERE tb1.curriculum_table_uuid = tb3.curriculum_table_uuid
                    ),NULL) 
                    AS sum_credit,
                IFNULL((
                    SELECT 
                    COUNT(tb4.subject_table_uuid)
                    FROM ${db["base"]}.tb_subject_trans AS tb3
                    LEFT JOIN ${
                      db["base"]
                    }.tb_subject AS tb4 ON tb3.subject_table_uuid = tb4.subject_table_uuid
                    WHERE tb1.curriculum_table_uuid = tb3.curriculum_table_uuid
                    ),NULL) 
                    AS count_credit
                FROM ${db["base"]}.tb_curriculum AS tb1
                LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid = tb2.school_table_uuid
                WHERE curriculum_table_uuid = ${connection.escape(
                  data.curriculum_table_uuid
                )}
                ORDER BY tb1.curriculum_year DESC
            ;`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}
Task.getCurriculumByYearClassID = function getCurriculumById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT *
                FROM ${db['base']}.tb_curriculum
                WHERE year_class_table_uuid = ${connection.escape(data.year_class_table_uuid)}
                      AND program = ${connection.escape(data.program)}
                      AND curriculum_year = ${connection.escape(data.curriculum_year)}
                      AND term = ${connection.escape(data.term)}
            ;`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertCurriculum = function insertCurriculum(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `INSERT INTO ${db["base"]}.tb_curriculum 
        (curriculum_table_uuid, curriculum_name, program, curriculum_year, school_table_uuid, year_class_table_uuid,term, is_active, create_date, create_by) 
        VALUES (
            ${connection.escape(data.curriculum_table_uuid)},
            ${connection.escape(data.curriculum_name)}, 
            ${connection.escape(data.program)},
            ${connection.escape(data.curriculum_year)},
            ${connection.escape(data.school_table_uuid)},
            ${connection.escape(data.year_class_table_uuid)},
            ${connection.escape(data.term)},
            true,
            now(), 
            ${connection.escape(data.create_by)}
            )`
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: { insertId: res.insertId }, require: true });
            }
        });
    });
};

Task.updateCurriculumById = function updateCurriculumById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_curriculum SET 
        curriculum_name = ${connection.escape(data.curriculum_name)}, 
        program = ${connection.escape(
          data.program
        )},
        curriculum_year = ${connection.escape(data.curriculum_year)},
        school_table_uuid = ${connection.escape(data.school_table_uuid)},
        year_class_table_uuid = ${connection.escape(data.year_class_table_uuid)},
        term = ${connection.escape(data.term)},
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE curriculum_table_uuid = ${connection.escape(
          data.curriculum_table_uuid
        )}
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

Task.deleteCurriculumById = function deleteCurriculumById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${
      db["base"]
    }.tb_curriculum WHERE curriculum_table_uuid = ${connection.escape(
      data.curriculum_table_uuid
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
