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

Task.getReportAwardBy = function getReportAwardBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  return new Promise((resolve, reject) => {
    var str_data = ""
    var str_school_group = ""
    var str_school_table = ""
    var str_year_table = ""
    var str_award_status = ""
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
        data.parcelObject.award_status &&
        data.parcelObject.award_status.length > 0
      ) {
        str_award_status = `AND tb3.award_status = "${data.parcelObject.award_status}"`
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
                COUNT(DISTINCT tb3.award_table_uuid) AS total_award,
        GROUP_CONCAT(tb3.award_table_uuid) AS school_table_uuid_award

                FROM ${db["base"]}.tb_school AS tb1
                LEFT JOIN ${db["base"]}.tb_school_group AS tb2 ON tb1.school_group_table_uuid = tb2.school_group_table_uuid
                LEFT JOIN ${db["base"]}.tb_award AS tb3 ON tb1.school_table_uuid = tb3.school_table_uuid ` +
      str_award_status +
      `
                WHERE 1    ` +
      str_school_group +
      str_school_table +
      str_year_table +
      str_data +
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

Task.getReportEventBy = function getReportEventBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  return new Promise((resolve, reject) => {
    var str_data = ""
    var str_school_group = ""
    var str_school_table = ""
    var str_year_table = ""
    var str_award_status = ""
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
                  COUNT(DISTINCT tb3.event_table_uuid) AS total_event,
                  GROUP_CONCAT(tb3.event_table_uuid) AS school_table_uuid_event

                  FROM ${db["base"]}.tb_school AS tb1
                  LEFT JOIN ${db["base"]}.tb_school_group AS tb2 ON tb1.school_group_table_uuid = tb2.school_group_table_uuid
                  LEFT JOIN ${db["base"]}.tb_event AS tb3 ON tb1.school_table_uuid = tb3.school_table_uuid
                  WHERE 1 
                  ` +
      str_school_group +
      str_school_table +
      str_year_table +
      str_data +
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

Task.getReportAwardBureauBy = function getReportAwardBureauBy(
  data,
  connection
) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  return new Promise((resolve, reject) => {
    var str_year = ""
    if (data.awardBureauObject) {
      if (
        data.awardBureauObject.checkYearData &&
        data.awardBureauObject.checkYearData.length > 0
      ) {
        str_year = `AND YEAR(tb1.award_day) IN (${data.awardBureauObject.checkYearData
          .map((id) => connection.escape(id))
          .join(", ")})`
      }
    }

    let sql =
      `
                SELECT YEAR(tb1.award_day) AS award_year,
                 COUNT(tb1.award_table_uuid) AS total_award,
                 GROUP_CONCAT(tb1.award_table_uuid) AS uuids
                FROM ${db["base"]}.tb_award AS tb1
                WHERE 1 
                ` +
      str_year +
      `
                
                AND tb1.award_status = "4"
                GROUP BY YEAR(tb1.award_day);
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

Task.getReportAwardBureauAndSchoolBy = function getReportAwardBureauAndSchoolBy(
  data,
  connection
) {
  return new Promise((resolve, reject) => {
    var str_year = ""
    if (data.awardBureauObject) {
      if (
        data.awardBureauObject.checkYearData &&
        data.awardBureauObject.checkYearData.length > 0
      ) {
        str_year = `AND YEAR(tb1.award_day) IN (${data.awardBureauObject.checkYearData
          .map((id) => connection.escape(id))
          .join(", ")})`
      }
    }

    let sql =
      `
                SELECT 
                SUM(CASE WHEN tb1.award_status = 1 || tb1.award_status = 2 || tb1.award_status = 3 THEN 1 ELSE 0 END) AS school_award,
                SUM(CASE WHEN tb1.award_status = 4 THEN 1 ELSE 0 END) AS bureau_award
                FROM ${db["base"]}.tb_award AS tb1
                WHERE 1 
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
