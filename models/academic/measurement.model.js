const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")
const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}

Task.getMeasurementById = function getMeasurementById(data, connection) {
  return new Promise((resolve, reject) => {
    let condition = ''
    if(data.codein !== '' && data.codein !== undefined ){
      condition += `ref_id IN (${connection.escape(data.codein)})`
    }
    if(data.ref_id !== '' && data.ref_id !== undefined ){
      condition += `ref_id = ${connection.escape(data.ref_id)}`
    }
    let sql = `SELECT * 
                FROM ${db["base"]}.tb_measurement AS tb 
                WHERE ${condition}
                ORDER BY indicator ASC`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertMeasurement = function insertMeasurement(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = " "
    data.measurement_list.map((item) => {
      const measurement_table_uuid = uuidv4()
      sql += `
      INSERT INTO ${db["base"]}.tb_measurement SET 
              measurement_table_uuid = ${connection.escape(measurement_table_uuid)},
              indicator = ${connection.escape(item.indicator)},
              measurement = ${connection.escape(item.measurement)},
              source_central = ${connection.escape(item.source_central)},
              ref_id = ${connection.escape(data.measurement_central_table_uuid)};
              `;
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
Task.updateMeasurementById = function updateMeasurementById(data, connection) {
  return new Promise((resolve, reject) => {
   let sql = " "
    data.measurement_list.map((item) => {
      sql += `UPDATE ${db["base"]}.tb_measurement SET 
              measurement = ${connection.escape(item.measurement)},
              source_central = ${connection.escape(item.source_central)}
              WHERE measurement_table_uuid = ${connection.escape(item.measurement_table_uuid)}`;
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
Task.deleteMeasurementById = function deleteMeasurementById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_measurement
    WHERE ref_id = ${connection.escape(data.measurement_central_table_uuid)}`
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
