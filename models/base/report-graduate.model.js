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

Task.getReportGraduateBy = function getReportGraduateBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
  return new Promise((resolve, reject) => {
    var str_data = ""
    var str_school_group = ""
    var str_school_table = ""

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

    let sql = `
        SELECT 
        tb1.*, 
        tb2.address_description, tb2.province_table_uuid, tb2.distrist_table_uuid, 
        tb2.sub_district_table_uuid,
        tb3.name_th AS provinces_name,
        tb4.name_th AS amphures_name,
        tb5.name_th AS tambons_name, tb5.zip_code,
        tb6.school_group_name,
        COUNT(CASE WHEN tb7.year_class_table_uuid IN (1, 2, 3) THEN tb7.school_table_uuid END) AS total_graduate_ton,
        COUNT(CASE WHEN tb7.year_class_table_uuid IN (4, 5, 6) THEN tb7.school_table_uuid END) AS total_graduate_plai
        FROM ${db["base"]}.tb_school AS tb1
        LEFT JOIN ${db["base"]}.tb_address AS tb2 ON tb1.address_table_uuid = tb2.address_table_uuid
        LEFT JOIN ${db["base"]}.tb_provinces AS tb3 ON tb2.province_table_uuid = tb3.id
        LEFT JOIN ${db["base"]}.tb_amphures AS tb4 ON tb2.distrist_table_uuid = tb4.id
        LEFT JOIN ${db["base"]}.tb_tambons AS tb5 ON tb2.sub_district_table_uuid = tb5.id
        LEFT JOIN ${db["base"]}.tb_school_group AS tb6 ON tb1.school_group_table_uuid = tb6.school_group_table_uuid
        LEFT JOIN (
            SELECT school_table_uuid, student_status, year_class_table_uuid
            FROM ${db["base"]}.tb_student
            WHERE student_status = "4"
        ) AS tb7 ON tb1.school_table_uuid = tb7.school_table_uuid
        WHERE 1     
        ${str_school_group}   
        ${str_school_table}       
        ${str_data}
        ${mTools.getCondition(school_table_uuid)}
        ${mTools.getCheckCondition(check_school_table_uuid)}
        GROUP BY tb1.school_table_uuid
        ORDER BY tb6.school_group_name ;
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
