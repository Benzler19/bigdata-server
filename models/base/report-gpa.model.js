// models/base/school.model.js
const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")
const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper'); 

Task.getReportGpaBy = function getReportGpaBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
  return new Promise((resolve, reject) => {
      var str_data = ""
      var str_school_group = ""
      var str_school_table = ""
      var str_level =""
      var str_year_table = ""
      var str_year_last = `AND tb3.academic_year_table_uuid IN (SELECT MAX(academic_year_table_uuid) FROM ${db["base"]}.tb_gpa)`
      if(data.parcelObject){
        if (data.parcelObject.school_group && data.parcelObject.school_group.length > 0) {
            str_school_group = `AND tb1.school_group_table_uuid IN (${data.parcelObject.school_group
            .map((id) => connection.escape(id))
            .join(", ")})`
        }
  
        if (data.parcelObject.school_table && data.parcelObject.school_table.length > 0) {
          str_school_table = `AND tb1.school_table_uuid IN (${data.parcelObject.school_table
            .map((id) => connection.escape(id))
            .join(", ")})`
        }
        if (data.parcelObject.purchase_year) {
          str_year_table = `AND tb4.academic_year_name = "${data.parcelObject.purchase_year}"`
          str_year_last = ""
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
        tb3.*,
        GROUP_CONCAT(tb3.gpa_table_uuid) AS uuids,
        (SELECT MAX(academic_year_table_uuid) FROM ${db["base"]}.tb_onet) AS last_year

    FROM ${db["base"]}.tb_school AS tb1
    LEFT JOIN ${db["base"]}.tb_school_group AS tb2 ON tb1.school_group_table_uuid = tb2.school_group_table_uuid
    LEFT JOIN ${db["base"]}.tb_gpa AS tb3 ON tb1.school_table_uuid COLLATE utf8mb4_0900_ai_ci = tb3.school_table_uuid COLLATE utf8mb4_0900_ai_ci 
    LEFT JOIN ${db["base"]}.tb_academic_year AS tb4 ON tb3.academic_year_table_uuid COLLATE utf8mb4_0900_ai_ci = tb4.academic_year_table_uuid COLLATE utf8mb4_0900_ai_ci
    WHERE 1
    ` +
    str_school_group +
    str_school_table +
    str_data +
    str_year_table +
    `
        ${mTools.getCondition(school_table_uuid)}
        ${mTools.getCheckCondition(check_school_table_uuid)}
        GROUP BY tb1.school_table_uuid, tb3.gpa_table_uuid
        ORDER BY tb2.school_group_name;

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


  Task.getReportGpaChartBy = function getReportGpaChartBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    const check_academic_year_table_uuid = schoolUUIDHelper.getCheckacAdemicYearUUID();
    let str_all = ""
    if(data.school_group_table_uuid != "" && data.school_group_table_uuid != null){
      str_all += `AND tb4.school_group_table_uuid = ${connection.escape(data.school_group_table_uuid)}`
    }
    if(data.school_table_uuid != "" && data.school_table_uuid != null){
      str_all += `AND tb4.school_table_uuid = ${connection.escape(data.school_table_uuid)}`
    }
    return new Promise((resolve, reject) => {
       
        let sql =
          `
          SELECT 
          AVG(tb3.gpa) AS total_gpa,
          GROUP_CONCAT(tb3.gpa_table_uuid) AS uuids,
          (SELECT MAX(academic_year_table_uuid) FROM ${db["base"]}.tb_onet) AS last_year
      FROM ${db["base"]}.tb_school AS tb4
      LEFT JOIN ${db["base"]}.tb_school_group AS tb2 ON tb4.school_group_table_uuid = tb2.school_group_table_uuid
      LEFT JOIN ${db["base"]}.tb_gpa AS tb3 ON tb4.school_table_uuid COLLATE utf8mb4_0900_ai_ci = tb3.school_table_uuid COLLATE utf8mb4_0900_ai_ci 
      LEFT JOIN ${db["base"]}.tb_academic_year AS tb1 ON tb3.academic_year_table_uuid COLLATE utf8mb4_0900_ai_ci = tb1.academic_year_table_uuid COLLATE utf8mb4_0900_ai_ci
      WHERE 1
          ${mTools.getCondition(school_table_uuid)}
          ${mTools.getCheckCondition(check_school_table_uuid)}
          ${mTools.getCheckacAdemicYear(check_academic_year_table_uuid)}
          ${str_all}
          ORDER BY tb2.school_group_name;
  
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