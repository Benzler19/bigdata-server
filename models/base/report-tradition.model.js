// models/base/school.model.js
const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")
const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}

Task.getReportTraditionYearBy = function getReportTraditionYearBy(
  data,
  connection
) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT  DISTINCT YEAR(tradition_date) AS tradition_year, YEAR(tradition_date) AS tradition_year_th FROM ${db["base"]}.tb_tradition AS tb`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.getReportTraditionBy = function getReportTraditionBy(data, connection) {
  return new Promise((resolve, reject) => {
    var str_data_year = ""
    var str_year = ""
    var str_data_month = ""
    var str_data_amphures = ""
    var str_agency = ""
    if (data.year && data.year.length > 0) {
      str_year = `AND YEAR(tradition_date) IN (${data.year
        .map((id) => connection.escape(id))
        .join(", ")})`
    }
    if (
      data.traditionObject &&
      data.traditionObject.tradition_year &&
      data.traditionObject.tradition_year.length > 0
    ) {
      str_data_year = `AND YEAR(tradition_date) IN (${data.traditionObject.tradition_year
        .map((id) => connection.escape(id))
        .join(", ")})`
    }
    if (
      data.traditionObject &&
      data.traditionObject.tradition_month &&
      data.traditionObject.tradition_month.length > 0
    ) {
      str_data_month = `AND MONTH(tradition_date) IN (${data.traditionObject.tradition_month
        .map((id) => connection.escape(id))
        .join(", ")})`
    }
    if (
      data.traditionObject &&
      data.traditionObject.amphures_id &&
      data.traditionObject.amphures_id.length > 0
    ) {
      str_data_amphures = `AND amphures_table_id IN (${data.traditionObject.amphures_id
        .map((id) => connection.escape(id))
        .join(", ")})`
    }
    if (data.agency) {
      str_agency = `AND tb2.agency = ${data.agency}`
    }
    let sql =
      `
      select tb1.*,COUNT(tb2.tradition_table_uuid) as count_t,
      GROUP_CONCAT(tb2.tradition_table_uuid) AS uuids
      from ${db["base"]}.tb_amphures as tb1 
      left join ${db["base"]}.tb_tradition as tb2 on tb1.id = tb2.amphures_table_id
      WHERE 1
  ` +
      str_year +
      str_data_year +
      str_data_month +
      str_data_amphures +
      str_agency +
      `
  
      GROUP BY tb1.id;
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

module.exports = Task
