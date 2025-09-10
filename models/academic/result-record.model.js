const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")
const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools")
const schoolUUIDHelper = require("../../shared/tools/schoolUUIDHelper")

Task.getResultRecordById = function getResultRecordById(data, connection) {
  const check_year_term = schoolUUIDHelper.getCheckYearTermUUID()
  return new Promise((resolve, reject) => {
    let condition = ""
    if (check_year_term) {
      const academic_year = check_year_term.substring(5, 1)
      const academic_year_term = check_year_term.substring(6, 7)
      str_year_term = `AND academic_year_name = ${academic_year} AND academic_year_term = ${academic_year_term}`
    }
    if (data.student_table_uuid !== "" && data.student_table_uuid !== undefined) {
      condition += `AND student_table_uuid = ${connection.escape(data.student_table_uuid)}`
    }
    let sql = `SELECT tb.*,tb1.first_name,tb1.last_name FROM ${db["base"]}.tb_summary AS tb 
                INNER JOIN tb_student as tb1 on tb.student_table_uuid COLLATE utf8mb4_general_ci = tb1.student_table_uuid
                WHERE tb.classroom_table_uuid = ${connection.escape(data.classroom_table_uuid)}
                ${str_year_term}
                ${condition} 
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

Task.insertResultRecord = function insertResultRecord(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = ""
    const check_year_term = schoolUUIDHelper.getCheckYearTermUUID()
        const academic_year = check_year_term.substring(5, 1)
        const academic_year_term = check_year_term.substring(6, 7)
    data.student?.map((item) => {
      const summary_table_uuid = uuidv4()
      sql += `
            INSERT INTO ${db["base"]}.tb_summary SET
            summary_table_uuid = ${connection.escape(summary_table_uuid)},
            student_table_uuid = ${connection.escape(item.student_table_uuid)},
            classroom_table_uuid = ${connection.escape(item.classroom_table_uuid)},
            school_table_uuid = ${connection.escape(item.school_table_uuid)},
            summary_credit_first = ${connection.escape(item.summary_credit_first)}, 
            summary_credit_sec = ${connection.escape(item.summary_credit_sec)},
            summary_credit_third = ${connection.escape(item.summary_credit_third)},
            additional_credit_first = ${connection.escape(item.additional_credit_first)},
            additional_credit_sec = ${connection.escape(item.additional_credit_sec)},
            additional_credit_third = ${connection.escape(item.additional_credit_third)},
            summary_read_first = ${connection.escape(item.summary_read_first)},
            summary_read_sec = ${connection.escape(item.summary_read_sec)},
            summary_read_third = ${connection.escape(item.summary_read_third)},
            summary_charistic_first = ${connection.escape(item.summary_charistic_first)},
            summary_charistic_sec = ${connection.escape(item.summary_charistic_sec)},
            summary_charistic_third = ${connection.escape(item.summary_charistic_third)},
            summary_activity_first = ${connection.escape(item.summary_activity_first)},
            summary_activity_sec = ${connection.escape(item.summary_activity_sec)},
            summary_activity_third = ${connection.escape(item.summary_activity_third)},
            academic_year_term = ${connection.escape(academic_year_term)},
            academic_year_name = ${connection.escape(academic_year)};
            `
    })
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: { insertId: res.insertId }, require: true })
      }
    })
  })
}
Task.updateResultRecordById = function updateResultRecordById(data, connection) {
    const check_year_term = schoolUUIDHelper.getCheckYearTermUUID()
  
    return new Promise((resolve, reject) => {
    let sql = ""
    if (check_year_term) {
        const academic_year = check_year_term.substring(5, 1)
        const academic_year_term = check_year_term.substring(6, 7)
        str_year_term = `AND academic_year_name = ${academic_year} AND academic_year_term = ${academic_year_term}`
      }
    if (data.student != "") {
      data.student?.map((item) => {
        sql += `
            UPDATE ${db["base"]}.tb_summary SET 
            school_table_uuid = ${connection.escape(item.school_table_uuid)},
            summary_credit_first = ${connection.escape(item.summary_credit_first)}, 
            summary_credit_sec = ${connection.escape(data.summary_credit_sec)},
            summary_credit_third = ${connection.escape(data.summary_credit_third)},
            additional_credit_first = ${connection.escape(data.additional_credit_first)},
            additional_credit_sec = ${connection.escape(data.additional_credit_sec)},
            additional_credit_third = ${connection.escape(data.additional_credit_third)},
            summary_read_first = ${connection.escape(data.summary_read_first)},
            summary_read_sec = ${connection.escape(data.summary_read_sec)},
            summary_read_third = ${connection.escape(data.summary_read_third)},
            summary_charistic_first = ${connection.escape(data.summary_charistic_first)},
            summary_charistic_sec = ${connection.escape(data.summary_charistic_sec)},
            summary_charistic_third = ${connection.escape(data.summary_charistic_third)},
            summary_activity_first = ${connection.escape(data.summary_activity_first)},
            summary_activity_sec = ${connection.escape(data.summary_activity_sec)},
            summary_activity_third = ${connection.escape(data.summary_activity_third)},
            academic_year_term = ${connection.escape(data.academic_year_term)},
            academic_year_name = ${connection.escape(data.academic_year_name)}
            WHERE classroom_table_uuid = ${connection.escape(item.classroom_table_uuid)}
            ${check_year_term};
            `
      })

      connection.query(sql, (err, res) => {
        if (err) {
          reject({ data: [], require: false, err: err })
        } else {
          resolve({ data: { insertId: res.insertId }, require: true })
        }
      })
    } else {
      resolve({ data: [], require: true })
    }
  })
}
module.exports = Task
