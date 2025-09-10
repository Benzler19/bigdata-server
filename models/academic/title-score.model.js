const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")
const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}

Task.getTitleScoreById = function getTitleScoreById(data, connection) {
  return new Promise((resolve, reject) => {
    let condition = ""
    if (data.academic_year_name != "" || data.academic_year_name === undefined) {
      condition += ` AND academic_year_name = ${connection.escape(data.academic_year_name)} `
    }
    if (data.academic_year_term != "" || data.academic_year_term === undefined) {
      condition += ` AND academic_year_term = ${connection.escape(data.academic_year_term)} `
    }
    let sql = `SELECT tb.* ,tb1.academic_year_name,tb1.academic_year_term, tb2.school_name, tb2.school_code
                    FROM ${db["base"]}.tb_title_score AS tb 
                    INNER JOIN ${db["base"]}.tb_score as tb1 on tb1.title_score_table_uuid = tb.title_score_table_uuid
                    INNER JOIN ${db["base"]}.tb_school as tb2 on tb.school_table_uuid = tb2.school_table_uuid
                    WHERE tb.classroom_table_uuid = ${connection.escape(data.classroom_table_uuid)}
                     AND tb.subject_table_uuid = ${connection.escape(data.subject_table_uuid)}
                     ${condition} LIMIT 1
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

Task.insertTitleScore = function insertTitleScore(data, connection) {
  return new Promise((resolve, reject) => {
    const attachment_table_uuid = uuidv4()
    let sql = ""
    if (data.attachments != "") {
      data.attachments?.map((item) => {
        sql += `
            INSERT INTO ${db["base"]}.tb_score 
            (
                score_table_uuid,
                file_name,
                base64,
                ref_id,
                create_by
            ) 
            VALUES (
                ${connection.escape(attachment_table_uuid)},
                ${connection.escape(item.file_name)},
                ${connection.escape(item.base64)},
                ${connection.escape(data.ref_id)}, 
                ${connection.escape(item.create_by)}
                );`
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

Task.updateTitleScoreById = function updateTitleScoreById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_attachment SET 
        base64 = ${connection.escape(data.base64)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE ref_id = ${connection.escape(data.ref_id)}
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

Task.deleteTitleScoreById = function deleteTitleScoreById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_attachment WHERE ref_id = ${connection.escape(data.ref_id)}`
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
