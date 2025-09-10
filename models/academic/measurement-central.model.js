const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")
const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}

Task.getMeasurementCentralById = function getMeasurementCentralById(
  data,
  connection
) {
  return new Promise((resolve, reject) => {
    let condition = ""
    if (data.source_table_uuid !== "" && data.source_table_uuid !== undefined) {
      condition += `source_table_uuid  = ${connection.escape(
        data.source_table_uuid
      )}`
    }
    if (
      data.measurement_central_table_uuid !== "" &&
      data.measurement_central_table_uuid !== undefined
    ) {
      condition += `measurement_central_table_uuid = ${connection.escape(
        data.measurement_central_table_uuid
      )}`
    }
    let sql = `SELECT * 
                FROM ${db["base"]}.tb_measurement_central AS tb 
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

Task.insertMeasurementCentral = function insertMeasurementCentral(
  data,
  connection
) {
  return new Promise((resolve, reject) => {
    let sql = `INSERT INTO ${db["base"]}.tb_measurement_central SET 
        measurement_central_table_uuid = ${connection.escape(data.measurement_central_table_uuid
        )},
        source_table_uuid = ${connection.escape(data.source_table_uuid)},
        class_year_text = ${connection.escape(data.class_year_text)},
        standard = ${connection.escape(data.standard)},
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
Task.updateMeasurementCentralById = function updateMeasurementCentralById
(data,connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_measurement_central SET 
    class_year_text = ${connection.escape(data.class_year_text)},
    standard = ${connection.escape(data.standard)},
    is_active = ${connection.escape(data.is_active)}
    WHERE measurement_central_table_uuid = ${connection.escape(data.measurement_central_table_uuid)}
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
Task.deleteMeasurementCentralById = function deleteMeasurementCentralById(data,connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_measurement_central 
    WHERE measurement_central_table_uuid = ${connection.escape(data.measurement_central_table_uuid)}`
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
