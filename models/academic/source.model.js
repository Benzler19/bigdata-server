const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")
const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}

Task.getSourceById = function getSourceById(data, connection) {
  return new Promise((resolve, reject) => {
    let condition = ""
    if (
      data.learning_sub_group_table_uuid !== "" &&
      data.learning_sub_group_table_uuid !== undefined
    ) {
      condition += `learning_sub_group_table_uuid  = ${connection.escape(
        data.learning_sub_group_table_uuid
      )}`
    }
    if (data.source_table_uuid !== "" && data.source_table_uuid !== undefined) {
      condition += `source_table_uuid = ${connection.escape(
        data.source_table_uuid
      )}`
    }
    let sql = `SELECT * 
                FROM ${db["base"]}.tb_source AS tb 
                WHERE ${condition} `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertSource = function insertSource(data, connection) {
  return new Promise((resolve, reject) => {
    const source_table_uuid = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_source SET 
        source_table_uuid = ${connection.escape(source_table_uuid)},
        learning_sub_group_table_uuid = ${connection.escape(
          data.learning_sub_group_table_uuid
        )},
        source_name = ${connection.escape(data.source_name)},
        create_by = ${connection.escape(data.username)},
        create_date = now(),
        is_active = 1
        `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: { insertId: res.insertId }, require: true })
      }
    })
  })
}
function surroundValuesWithDoubleQuotes(inputString) {
  let value = inputString.map(function (item) {
    return '"' + item + '"'
  })
  return value
}
Task.updateSourceById = function updateSourceById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_source SET 
        update_date = now(),
        source_name = ${connection.escape(data.source_name)},
        update_by = ${connection.escape(data.username)}
        WHERE source_table_uuid = ${connection.escape(data.source_table_uuid)};
        `
    if (data.student != "") {
      data.student?.map((item) => {
        sql += `
            UPDATE ${db["base"]}.tb_score SET 
            score = '[${item.score}]',
            total_score = ${connection.escape(item.total_score)},
            update_by = ${connection.escape(item.username)}
            WHERE student_table_uuid = ${connection.escape(
              item.student_table_uuid
            )} AND source_table_uuid = ${connection.escape(
          item.source_table_uuid
        )};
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
Task.deleteSourceById = function deleteSourceById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${
      db["base"]
    }.tb_source WHERE source_table_uuid = ${connection.escape(data.source_table_uuid)}`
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
