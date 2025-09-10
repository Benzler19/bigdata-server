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

Task.getReportSchoolBugetBy = function getReportSchoolBugetBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  return new Promise((resolve, reject) => {
    var str_data = ""
    var str_school_group = ""
    var str_school_table = ""
    var str_talen_conditions = ""
    var str_budget_table = ""
    if (data.parcelObject) {
      if (
        data.parcelObject.school_group &&
        data.parcelObject.school_group.length > 0
      ) {
        str_school_group = `AND tb1.school_group_table_uuid IN (${data.parcelObject.school_group
          .map((id) => connection.escape(id))
          .join(", ")})`
      }

      if (
        data.parcelObject.school_table &&
        data.parcelObject.school_table.length > 0
      ) {
        str_school_table = `AND tb1.school_table_uuid IN (${data.parcelObject.school_table
          .map((id) => connection.escape(id))
          .join(", ")})`
      }

      if (
        data.parcelObject.purchase_year &&
        data.parcelObject.purchase_year.length > 0
      ) {
        str_budget_table = `AND tb3.school_budget_year IN (${data.parcelObject.purchase_year
          .map((id) => connection.escape(id))
          .join(", ")})`
      }
    }
    if (data.data && data.data.length > 0) {
      str_data = `AND tb1.school_group_table_uuid IN (${data.data
        .map((id) => connection.escape(id))
        .join(", ")})`
    }

    let sql =
      `   
            SELECT
            tb1.*,
            tb2.school_group_name,
            SUM(tb3.school_budget) AS total_buget,
            GROUP_CONCAT(tb3.school_budget_table_uuid) AS uuids
            FROM ${db["base"]}.tb_school AS tb1
            LEFT JOIN ${db["base"]}.tb_school_group AS tb2 ON tb1.school_group_table_uuid = tb2.school_group_table_uuid
            LEFT JOIN ${db["base"]}.tb_school_budget as tb3 ON (tb1.school_table_uuid = tb3.school_table_uuid)
            WHERE 1 
                ` +
      str_school_group +
      str_school_table +
      str_talen_conditions +
      str_data +
      str_budget_table +
      `
              ${mTools.getCondition(school_table_uuid)}
              ${mTools.getCheckCondition(check_school_table_uuid)}
                GROUP BY tb1.school_table_uuid
                ORDER BY tb2.school_group_name ;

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
