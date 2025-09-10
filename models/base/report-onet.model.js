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

Task.getReportOnetBy = function getReportOnetBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
  return new Promise((resolve, reject) => {
      var str_data = ""
      var str_school_group = ""
      var str_school_table = ""
      var str_level =""
      var str_year_table = ""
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
        if (data.parcelObject.level && data.parcelObject.level.length > 0) {
          str_level = `AND tb4.year_class_name = "${data.parcelObject.level}"`
        }
        if (data.parcelObject.purchase_year) {
          str_year_table = `AND tb5.academic_year_name = "${data.parcelObject.purchase_year}"`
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
        (SELECT MAX(academic_year_table_uuid) FROM ${db["base"]}.tb_onet) AS last_year
    FROM ${db["base"]}.tb_school AS tb1
    LEFT JOIN ${db["base"]}.tb_school_group AS tb2 ON tb1.school_group_table_uuid = tb2.school_group_table_uuid
    LEFT JOIN ${db["base"]}.tb_onet AS tb3 ON tb1.school_table_uuid COLLATE utf8mb4_0900_ai_ci = tb3.school_table_uuid COLLATE utf8mb4_0900_ai_ci 
    LEFT JOIN ${db["base"]}.tb_year_class AS tb4 ON tb3.year_class_table_uuid COLLATE utf8mb4_0900_ai_ci = tb4.year_class_table_uuid COLLATE utf8mb4_0900_ai_ci
    LEFT JOIN ${db["base"]}.tb_academic_year AS tb5 ON tb3.academic_year_table_uuid COLLATE utf8mb4_0900_ai_ci = tb5.academic_year_table_uuid COLLATE utf8mb4_0900_ai_ci
    WHERE 1
    ` +
    str_school_group +
    str_school_table +
    str_year_table +
    str_level +
    str_data +
    `
        ${mTools.getCondition(school_table_uuid)}
        ${mTools.getCheckCondition(check_school_table_uuid)}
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


  Task.getReportOnetAVGBy = function getReportOnetAVGBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    let str_all = ""
    if(data.school_group_table_uuid != "" && data.school_group_table_uuid != null){
      str_all += `AND tb1.school_group_table_uuid = ${connection.escape(data.school_group_table_uuid)}`
    }
    if(data.school_table_uuid != "" && data.school_table_uuid != null){
      str_all += `AND tb1.school_table_uuid = ${connection.escape(data.school_table_uuid)}`
    }
    if(data.year_class_table_uuid != "" && data.year_class_table_uuid != null){
      str_all += `AND tb3.year_class_table_uuid = ${connection.escape(data.year_class_table_uuid)}`
    }
    if(data.group_year_class_select != "" && data.group_year_class_select != null){
      str_all += `AND tb3.year_class_table_uuid IN (${data.group_year_class_select
        .map((id) => connection.escape(id))
        .join(", ")})`
    }
    return new Promise((resolve, reject) => {
        let sql =
          `
          SELECT 
          
          AVG(onet_thai_m3) AS avg_onet_thai_m3,
          AVG(onet_math_m3) AS avg_onet_math_m3,
          AVG(onet_science_m3) AS avg_onet_science_m3,
          AVG(onet_english_m3) AS avg_onet_english_m3,
          AVG(onet_thai_m6) AS avg_thai_m6,
          AVG(onet_math_m6) AS avg_math_m6,
          AVG(onet_science_m6) AS avg_science_m6,
          AVG(onet_english_m6) AS avg_english_m6,
          AVG(onet_social_m6) AS avg_social_m6

      FROM ${db["base"]}.tb_school AS tb1
      LEFT JOIN ${db["base"]}.tb_school_group AS tb2 ON tb1.school_group_table_uuid = tb2.school_group_table_uuid
      LEFT JOIN ${db["base"]}.tb_onet AS tb3 ON tb1.school_table_uuid COLLATE utf8mb4_0900_ai_ci = tb3.school_table_uuid COLLATE utf8mb4_0900_ai_ci 
      LEFT JOIN ${db["base"]}.tb_year_class AS tb4 ON tb3.year_class_table_uuid COLLATE utf8mb4_0900_ai_ci = tb4.year_class_table_uuid COLLATE utf8mb4_0900_ai_ci
      LEFT JOIN ${db["base"]}.tb_academic_year AS tb5 ON tb3.academic_year_table_uuid COLLATE utf8mb4_0900_ai_ci = tb5.academic_year_table_uuid COLLATE utf8mb4_0900_ai_ci
      WHERE 1
    
          ${mTools.getCondition(school_table_uuid)}
          ${mTools.getCheckCondition(check_school_table_uuid)}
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