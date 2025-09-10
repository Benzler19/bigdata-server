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

Task.getReportSchedulelBy = function getReportSchedulelBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  return new Promise((resolve, reject) => {
    var str_data = ""
    var str_school_group = ""
    var str_school_table = ""
    var str_defectiveness_conditions = ""
    var str_nationality_table = ""
    var str_student_status_table = ""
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
        data.parcelObject.nationality &&
        data.parcelObject.nationality.length > 0
      ) {
        str_nationality_table = `AND tb7.nationality IN (${data.parcelObject.nationality
          .map((id) => connection.escape(id))
          .join(", ")})`
      }
      if (
        data.parcelObject.disability &&
        data.parcelObject.disability.length > 0
      ) {
        if (data.parcelObject.disability.includes("1")) {
          str_defectiveness_conditions += ` OR tb9.vision_defectiveness = 1 `
        }
        if (data.parcelObject.disability.includes("2")) {
          str_defectiveness_conditions += ` OR tb9.heard_defectiveness = 1 `
        }
        if (data.parcelObject.disability.includes("3")) {
          str_defectiveness_conditions += ` OR tb9.intelligence_defectiveness = 1 `
        }
        if (data.parcelObject.disability.includes("4")) {
          str_defectiveness_conditions += ` OR tb9.physical_defectiveness = 1 `
        }
        if (data.parcelObject.disability.includes("5")) {
          str_defectiveness_conditions += ` OR tb9.learn_defectiveness = 1 `
        }
        if (data.parcelObject.disability.includes("6")) {
          str_defectiveness_conditions += ` OR tb9.behavior_defectiveness = 1 `
        }
        if (data.parcelObject.disability.includes("7")) {
          str_defectiveness_conditions += ` OR tb9.communicate_defectiveness = 1 `
        }
        if (data.parcelObject.disability.includes("8")) {
          str_defectiveness_conditions += ` OR tb9.autism_defectiveness = 1 `
        }
        if (data.parcelObject.disability.includes("9")) {
          str_defectiveness_conditions += ` OR tb9.duplicate_defectiveness = 1 `
        }

        if (str_defectiveness_conditions.length > 0) {
          str_defectiveness_conditions =
            " AND (" + str_defectiveness_conditions.substr(4) + ")"
        }
      }
      if (
        data.parcelObject.student_status &&
        data.parcelObject.student_status.length > 0
      ) {
        str_student_status_table = `AND tb7.student_status IN (${data.parcelObject.student_status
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
              tb6.school_group_name,
              COUNT(DISTINCT tb7.student_table_uuid) AS total_student,
              GROUP_CONCAT(tb7.student_table_uuid) AS student_uuids
              FROM ${db["base"]}.tb_school AS tb1
              LEFT JOIN ${db["base"]}.tb_school_group AS tb6 ON tb1.school_group_table_uuid = tb6.school_group_table_uuid
              LEFT JOIN ${db["base"]}.tb_student AS tb7 ON tb1.school_table_uuid = tb7.school_table_uuid  ` +
      str_nationality_table +
      str_student_status_table +
      `
              LEFT JOIN ${db["base"]}.tb_co_education as tb9 on tb7.co_education_table_uuid COLLATE utf8mb4_0900_ai_ci = tb9.co_education_table_uuid COLLATE utf8mb4_0900_ai_ci 
              
              WHERE 1    ` +
      str_school_group +
      str_school_table +
      str_data +
      str_defectiveness_conditions +
      `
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

Task.getReportSchedulelClassRoomBy = function getReportSchedulelClassRoomBy(
  data,
  connection
) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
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

    let sql =
      `
              SELECT 
              tb1.*, 
              tb2.address_description, tb2.province_table_uuid, tb2.distrist_table_uuid, 
              tb2.sub_district_table_uuid,
              tb3.name_th AS provinces_name,
              tb4.name_th AS amphures_name,
              tb5.name_th AS tambons_name, tb5.zip_code,
              tb6.school_group_name,
              COUNT(DISTINCT tb8.classroom_table_uuid) AS total_classroom,
              GROUP_CONCAT(tb8.classroom_table_uuid) AS classroom_uuids
              FROM ${db["base"]}.tb_school AS tb1
              LEFT JOIN ${db["base"]}.tb_address AS tb2 ON tb1.address_table_uuid = tb2.address_table_uuid
              LEFT JOIN ${db["base"]}.tb_provinces AS tb3 ON tb2.province_table_uuid = tb3.id
              LEFT JOIN ${db["base"]}.tb_amphures AS tb4 ON tb2.distrist_table_uuid = tb4.id
              LEFT JOIN ${db["base"]}.tb_tambons AS tb5 ON tb2.sub_district_table_uuid = tb5.id
              LEFT JOIN ${db["base"]}.tb_school_group AS tb6 ON tb1.school_group_table_uuid = tb6.school_group_table_uuid
              LEFT JOIN ${db["base"]}.tb_classroom as tb8 ON tb1.school_table_uuid = tb8.school_table_uuid
              WHERE 1    ` +
      str_school_group +
      str_school_table +
      str_data +
      `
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
