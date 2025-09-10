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

Task.getReportTempleBy = function getReportTempleBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  return new Promise((resolve, reject) => {
    var str_amphures = ""
    var str_temple_type = ""
    if (data.templeObject) {
      if (
        data.templeObject.amphures &&
        data.templeObject.amphures.length > 0
      ) {
        str_amphures = `AND tb2.distrist_table_uuid IN (${data.templeObject.amphures
          .map((id) => connection.escape(id))
          .join(", ")})`
      }
      if (
        data.templeObject.temple_type &&
        data.templeObject.temple_type.length > 0
      ) {
        str_temple_type = `AND tb3.temple_type IN (${data.templeObject.temple_type
          .map((id) => connection.escape(id))
          .join(", ")})`
      }
    }
    let sql = `
    SELECT
    tb1.id,
    tb1.name_th AS amphures_name,
    COUNT(tb3.address_table_uuid) AS total_temple,
    GROUP_CONCAT(tb3.temple_table_uuid) AS uuids
    FROM ${db["base"]}.tb_amphures AS tb1
    LEFT JOIN ${db["base"]}.tb_address AS tb2 ON tb1.id = tb2.distrist_table_uuid   
    LEFT JOIN ${db["base"]}.tb_temple AS tb3 on tb2.address_table_uuid = tb3.address_table_uuid    
    WHERE tb1.province_id = 19
    ${str_amphures}  
    ${str_temple_type}  
    GROUP BY tb1.id, tb1.name_th
    ORDER BY tb1.name_th;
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
