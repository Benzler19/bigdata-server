// models/base/school.model.js
const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")
const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}

Task.getTraditionBy = function getTraditionBy(data, connection) {
  return new Promise((resolve, reject) => {
    var str_uuids = ""
    var str_agency = ""
    if (data.uuids) {
      str_uuids = `AND tradition_table_uuid IN (${data.uuids
        .map((id) => connection.escape(id))
        .join(", ")})`
    }
    if (data.agency){
      str_agency = `AND agency = (${data.agency})`
    }
    let sql =
      `SELECT * FROM ${db["base"]}.tb_tradition AS tb WHERE 1 ` + str_uuids + str_agency +``
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.getTraditionById = function getTraditionById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT * FROM ${
      db["base"]
    }.tb_tradition AS tb WHERE tradition_table_uuid = 
        ${connection.escape(data.tradition_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertTradition = function insertTradition(data, connection) {
  return new Promise((resolve, reject) => {
    const tradition_table_uuid = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_tradition 
        (
            tradition_table_uuid,
            tradition_name,
            amphures_table_id,
            tradition_date,
            announce_date,
            tradition_end_date,
            agency,
            tradition_consideration,
            tradition_meet_no,
            description,
            is_active,
            create_date,
            create_by
        ) 
        VALUES (
            ${connection.escape(tradition_table_uuid)},
            ${connection.escape(data.tradition_name)}, 
            ${connection.escape(data.amphures_table_id)},
            ${connection.escape(data.tradition_date)}, 
            ${connection.escape(data.announce_date)},
            ${connection.escape(data.tradition_end_date)},
            ${connection.escape(data.agency)}, 
            ${connection.escape(data.tradition_consideration)}, 
            ${connection.escape(data.tradition_meet_no)}, 
            ${connection.escape(data.description)}, 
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
}

Task.updateTraditionById = function updateTraditionById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_tradition SET 
        tradition_name = ${connection.escape(data.tradition_name)}, 
        amphures_table_id = ${connection.escape(data.amphures_table_id)},
        tradition_date = ${connection.escape(data.tradition_date)},
        announce_date = ${connection.escape(data.announce_date)}, 
        tradition_end_date = ${connection.escape(data.tradition_end_date)}, 
        agency = ${connection.escape(data.agency)}, 
        tradition_consideration = ${connection.escape(
          data.tradition_consideration
        )},
        tradition_meet_no = ${connection.escape(data.tradition_meet_no)},
        description = ${connection.escape(data.description)},
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE tradition_table_uuid = ${connection.escape(
          data.tradition_table_uuid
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

Task.deleteTraditionById = function deleteTraditionById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${
      db["base"]
    }.tb_tradition WHERE tradition_table_uuid = ${connection.escape(
      data.tradition_table_uuid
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
