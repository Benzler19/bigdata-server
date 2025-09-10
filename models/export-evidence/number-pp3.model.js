// models/base/school.model.js
const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")
const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools")
const schoolUUIDHelper = require("../../shared/tools/schoolUUIDHelper")
Task.getNumberPP3By = function getNumberPP3By(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT 
                tb1.*
                FROM ${db["base"]}.tb_number_pp3 AS tb1
                WHERE 1
        ${mTools.getCondition(school_table_uuid)}
        ${mTools.getCheckCondition(check_school_table_uuid)}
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

Task.getNumberPP3ById = function getNumberPP3ById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT * FROM ${db["base"]}.tb_number_pp3 AS tb WHERE number_pp3_table_uuid = 
        ${connection.escape(data.number_pp3_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.getExportPP3CreditBy = function getExportPP3CreditBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  return new Promise((resolve, reject) => {
    let str_year_class = ""
    if (data.year_class_table_uuid) {
      str_year_class = `AND tb1.year_class_table_uuid IN (${connection.escape(data.year_class_table_uuid)})`
    }
    let sql =
      `
              SELECT 
                tb1.student_table_uuid,
                SUM(CASE WHEN period_type = 1 then tb5.credit else 0 END) AS credit_sum,
                SUM(CASE WHEN tb4.total_score >= 50 THEN tb5.credit ELSE 0 END) AS credit_cal,
                SUM(CASE WHEN tb4.total_score = 'ผ' AND tb4.period_type = 2 THEN 1 ELSE 0 END) AS activity_sum,
                SUM(CASE WHEN tb4.period_type = 2 THEN 1 ELSE 0 END) AS activity_cal,
                SUM(CASE
                    WHEN tb4.period_type = 1 THEN
                        CASE
                            WHEN tb4.total_score >= 0 AND tb4.total_score <= 49 THEN 0
                            WHEN tb4.total_score >= 50 AND tb4.total_score <= 54 THEN 1
                            WHEN tb4.total_score >= 55 AND tb4.total_score <= 59 THEN 1.5
                            WHEN tb4.total_score >= 60 AND tb4.total_score <= 64 THEN 2.0
                            WHEN tb4.total_score >= 65 AND tb4.total_score <= 69 THEN 2.5
                            WHEN tb4.total_score >= 70 AND tb4.total_score <= 74 THEN 3.0
                            WHEN tb4.total_score >= 75 AND tb4.total_score <= 79 THEN 3.5
                            WHEN tb4.total_score >= 80 AND tb4.total_score <= 100 THEN 4.0
                            ELSE 0 
                        END * tb5.credit
                    ELSE 0
                END) AS multiply
                FROM ${db["base"]}.tb_student AS tb1
                LEFT JOIN ${db["base"]}.tb_score AS tb4 ON tb1.student_table_uuid = tb4.student_table_uuid COLLATE utf8mb4_0900_ai_ci
                LEFT JOIN ${db["base"]}.tb_subject AS tb5 ON tb4.subject_table_uuid = tb5.subject_table_uuid COLLATE utf8mb4_general_ci
                WHERE 1
                ` +
                str_year_class +
                `
                ${mTools.getCondition(school_table_uuid)}
                ${mTools.getCheckCondition(check_school_table_uuid)}
                GROUP BY tb1.student_table_uuid
                    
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
Task.getMaxReadAnalysis = function getMaxReadAnalysis(data, connection) {
  return new Promise((resolve, reject) => {
    let str_year_class = ""
    if (data.year_class_table_uuid) {
      str_year_class = `AND tb1.year_class_table_uuid IN (${connection.escape(data.year_class_table_uuid)})`
    }
    let sql = `
            WITH RankedReadAnalysis AS (
                SELECT
                    student_table_uuid,
                    read_analysis,
                    characteristics,
                    ROW_NUMBER() OVER (PARTITION BY student_table_uuid ORDER BY COUNT(*) DESC) AS rn
                FROM
                    ${db["base"]}.tb_score
                GROUP BY
                student_table_uuid, read_analysis,characteristics
            )
            SELECT
                student_table_uuid,
                read_analysis ,
                characteristics
            FROM
                RankedReadAnalysis
            WHERE rn = 1;
               ${str_year_class}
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

Task.insertNumberPP3 = function insertNumberPP3(data, connection) {
  return new Promise((resolve, reject) => {
    const number_pp3_table_uuid = uuidv4()

    let sql_check_student = `
            SELECT * FROM ${db["base"]}.tb_number_pp3 AS tb1
            WHERE tb1.student_table_uuid = ${connection.escape(data.student_table_uuid)}
        `
    connection.query(sql_check_student, (err, res) => {
      if (res[0] != "" && res[0] != null) {
        let sql_delete = `DELETE FROM ${db["base"]}.tb_number_pp3 WHERE student_table_uuid = ${connection.escape(res[0].student_table_uuid)}`
        connection.query(sql_delete, (err, res) => {
          if (err) {
            reject({ data: [], require: false, err: err })
          } else {
            resolve({ data: res, require: true })
          }
        })
      }
      let sql = `INSERT INTO ${db["base"]}.tb_number_pp3 
            (
                number_pp3_table_uuid,
                school_table_uuid,
                student_table_uuid,
                number_data,
                number_no,
                number_no1,
                approve_date,
                is_active,
                create_date,
                create_by
            ) 
            VALUES (
                ${connection.escape(number_pp3_table_uuid)},
                ${connection.escape(data.school_table_uuid)},
                ${connection.escape(data.student_table_uuid)}, 
                ${connection.escape(data.number_data)}, 
                ${connection.escape(data.number_no)},
                ${connection.escape(data.number_no1)},
                ${connection.escape(data.approve_date)},
                true,
                now(),
                ${connection.escape(data.create_by)}
                )`
      connection.query(sql, (err, res) => {
        if (err) {
          reject({ data: [], require: false, err: err })
        } else {
          resolve({ data: { insertId: res.insertId }, require: true })
        }
      })
    })
  })
}

Task.updateNumberPP3ById = function updateNumberPP3ById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_number_pp3 SET 
        school_table_uuid = ${connection.escape(data.school_table_uuid)}, 
        student_table_uuid = ${connection.escape(data.student_table_uuid)}, 
        number_data = ${connection.escape(data.number_data)}, 
        number_no = ${connection.escape(data.number_no)}, 
        number_no = ${connection.escape(data.number_no1)}, 
        update_by = ${connection.escape(data.update_by)}
        WHERE number_pp3_table_uuid = ${connection.escape(data.number_pp3_table_uuid)}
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

Task.deleteNumberPP3ById = function deleteNumberPP3ById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_number_pp3 WHERE number_pp3_table_uuid = ${connection.escape(data.number_pp3_table_uuid)}`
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
