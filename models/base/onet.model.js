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
Task.getOnetBy = function getOnetBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  return new Promise((resolve, reject) => {
    var str_school = ""
    var str_uuids = ""
    if (data.school_table_uuid) {
      str_school = `AND tb1.school_table_uuid = (${connection.escape(
        data.school_table_uuid
      )})`
    }
    if (data.uuids) {
      str_uuids = `AND tb1.onet_table_uuid IN (${data.uuids
        .map((id) => connection.escape(id))
        .join(", ")})`
    }
    let sql =
      `
                SELECT 
                tb1.*,
                tb2.school_name,
                tb3.year_class_name,
                tb4.academic_year_name,
                tb4.academic_year_term,
                tb5.runno
                FROM ${db["base"]}.tb_onet AS tb1
                LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid COLLATE utf8mb4_general_ci = tb2.school_table_uuid
                LEFT JOIN ${db["base"]}.tb_year_class AS tb3 ON tb1.year_class_table_uuid COLLATE utf8mb4_general_ci = tb3.year_class_table_uuid
                LEFT JOIN ${db["base"]}.tb_academic_year AS tb4 ON tb1.academic_year_table_uuid COLLATE utf8mb4_general_ci = tb4.academic_year_table_uuid
                LEFT JOIN ${db["base"]}.tb_school_group AS tb5 ON tb2.school_group_table_uuid COLLATE utf8mb4_general_ci = tb5.school_group_table_uuid
                WHERE 1
                ` +
      str_school +
      str_uuids +
      `
                ${mTools.getCondition(school_table_uuid)}
                ${mTools.getCheckCondition(check_school_table_uuid)}
                ORDER BY
                tb3.year_class_name ASC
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

Task.getOnetById = function getOnetById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT 
        tb1.*,
        tb2.school_name,
        tb3.year_class_name
        FROM ${db["base"]}.tb_onet AS tb1
        LEFT JOIN ${
          db["base"]
        }.tb_school AS tb2 ON tb1.school_table_uuid COLLATE utf8mb4_general_ci = tb2.school_table_uuid
        LEFT JOIN ${
          db["base"]
        }.tb_year_class AS tb3 ON tb1.year_class_table_uuid COLLATE utf8mb4_general_ci = tb3.year_class_table_uuid
        WHERE onet_table_uuid = 
        ${connection.escape(data.onet_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertOnet = function insertOnet(data, connection) {
  return new Promise((resolve, reject) => {
    const onet_table_uuid = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_onet 
        (onet_table_uuid,  academic_year_table_uuid, school_table_uuid, onet_gpa, year_class_table_uuid, 
        onet_thai_m3, onet_math_m3, onet_science_m3, onet_english_m3,
        onet_thai_province_m3, onet_math_province_m3, onet_science_province_m3, onet_english_province_m3,
        onet_thai_affiliation_m3, onet_math_affiliation_m3, onet_science_affiliation_m3, onet_english_affiliation_m3,
        onet_thai_country_m3, onet_math_country_m3, onet_science_country_m3, onet_english_country_m3,
        onet_thai_m6, onet_math_m6, onet_science_m6, onet_english_m6, onet_social_m6,
        onet_thai_province_m6, onet_math_province_m6, onet_science_province_m6, onet_english_province_m6,onet_social_province_m6,
        onet_thai_affiliation_m6, onet_math_affiliation_m6, onet_science_affiliation_m6, onet_english_affiliation_m6,onet_social_affiliation_m6,
        onet_thai_country_m6, onet_math_country_m6, onet_science_country_m6, onet_english_country_m6,onet_social_country_m6,
        is_active, create_date, create_by) 
        VALUES (
            ${connection.escape(onet_table_uuid)},
            ${connection.escape(data.academic_year_table_uuid)},
            ${connection.escape(data.school_table_uuid)}, 
            ${connection.escape(data.onet_gpa)}, 
            ${connection.escape(data.year_class_table_uuid)},
            ${connection.escape(data.onet_thai_m3)},
            ${connection.escape(data.onet_math_m3)},
            ${connection.escape(data.onet_science_m3)},
            ${connection.escape(data.onet_english_m3)},
            ${connection.escape(data.onet_thai_province_m3)},
            ${connection.escape(data.onet_math_province_m3)},
            ${connection.escape(data.onet_science_province_m3)},
            ${connection.escape(data.onet_english_province_m3)},
            ${connection.escape(data.onet_thai_affiliation_m3)},
            ${connection.escape(data.onet_math_affiliation_m3)},
            ${connection.escape(data.onet_science_affiliation_m3)},
            ${connection.escape(data.onet_english_affiliation_m3)},
            ${connection.escape(data.onet_thai_country_m3)},
            ${connection.escape(data.onet_math_country_m3)},
            ${connection.escape(data.onet_science_country_m3)},
            ${connection.escape(data.onet_english_country_m3)},
            ${connection.escape(data.onet_thai_m6)},
            ${connection.escape(data.onet_math_m6)},
            ${connection.escape(data.onet_science_m6)},
            ${connection.escape(data.onet_english_m6)},
            ${connection.escape(data.onet_social_m6)},
            ${connection.escape(data.onet_thai_province_m6)},
            ${connection.escape(data.onet_math_province_m6)},
            ${connection.escape(data.onet_science_province_m6)},
            ${connection.escape(data.onet_english_province_m6)},
            ${connection.escape(data.onet_social_province_m6)},
            ${connection.escape(data.onet_thai_affiliation_m6)},
            ${connection.escape(data.onet_math_affiliation_m6)},
            ${connection.escape(data.onet_science_affiliation_m6)},
            ${connection.escape(data.onet_english_affiliation_m6)},
            ${connection.escape(data.onet_social_affiliation_m6)},
            ${connection.escape(data.onet_thai_country_m6)},
            ${connection.escape(data.onet_math_country_m6)},
            ${connection.escape(data.onet_science_country_m6)},
            ${connection.escape(data.onet_english_country_m6)},
            ${connection.escape(data.onet_social_country_m6)},
            true,
            now(),
            ${connection.escape(data.create_by)}
            )`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: { insertId: res.insertId }, require: true })
      }
    })
  })
}

Task.updateOnetById = function updateOnetById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_onet SET 
        academic_year_table_uuid = ${connection.escape(
          data.academic_year_table_uuid
        )},
        school_table_uuid = ${connection.escape(data.school_table_uuid)}, 
        onet_gpa = ${connection.escape(data.onet_gpa)}, 
        year_class_table_uuid = ${connection.escape(
          data.year_class_table_uuid
        )}, 
        onet_thai_m3 = ${connection.escape(data.onet_thai_m3)}, 
        onet_math_m3 = ${connection.escape(data.onet_math_m3)}, 
        onet_science_m3 = ${connection.escape(data.onet_science_m3)}, 
        onet_english_m3 = ${connection.escape(data.onet_english_m3)}, 
        onet_thai_province_m3 = ${connection.escape(
          data.onet_thai_province_m3
        )}, 
        onet_math_province_m3 = ${connection.escape(
          data.onet_math_province_m3
        )}, 
        onet_science_province_m3 = ${connection.escape(
          data.onet_science_province_m3
        )}, 
        onet_english_province_m3 = ${connection.escape(
          data.onet_english_province_m3
        )}, 
        onet_thai_affiliation_m3 = ${connection.escape(
          data.onet_thai_affiliation_m3
        )}, 
        onet_math_affiliation_m3 = ${connection.escape(
          data.onet_math_affiliation_m3
        )}, 
        onet_science_affiliation_m3 = ${connection.escape(
          data.onet_science_affiliation_m3
        )}, 
        onet_english_affiliation_m3 = ${connection.escape(
          data.onet_english_affiliation_m3
        )}, 
        onet_thai_country_m3 = ${connection.escape(data.onet_thai_country_m3)}, 
        onet_math_country_m3 = ${connection.escape(data.onet_math_country_m3)}, 
        onet_science_country_m3 = ${connection.escape(
          data.onet_science_country_m3
        )}, 
        onet_english_country_m3 = ${connection.escape(
          data.onet_english_country_m3
        )}, 
        onet_thai_m6 = ${connection.escape(data.onet_thai_m6)}, 
        onet_math_m6 = ${connection.escape(data.onet_math_m6)}, 
        onet_science_m6 = ${connection.escape(data.onet_science_m6)}, 
        onet_english_m6 = ${connection.escape(data.onet_english_m6)}, 
        onet_social_m6 = ${connection.escape(data.onet_social_m6)}, 
        onet_thai_province_m6 = ${connection.escape(
          data.onet_thai_province_m6
        )}, 
        onet_math_province_m6 = ${connection.escape(
          data.onet_math_province_m6
        )}, 
        onet_science_province_m6 = ${connection.escape(
          data.onet_science_province_m6
        )}, 
        onet_english_province_m6 = ${connection.escape(
          data.onet_english_province_m6
        )}, 
        onet_social_province_m6 = ${connection.escape(
          data.onet_social_province_m6
        )}, 
        onet_thai_affiliation_m6 = ${connection.escape(
          data.onet_thai_affiliation_m6
        )}, 
        onet_math_affiliation_m6 = ${connection.escape(
          data.onet_math_affiliation_m6
        )}, 
        onet_science_affiliation_m6 = ${connection.escape(
          data.onet_science_affiliation_m6
        )}, 
        onet_english_affiliation_m6 = ${connection.escape(
          data.onet_english_affiliation_m6
        )}, 
        onet_social_affiliation_m6 = ${connection.escape(
          data.onet_social_affiliation_m6
        )}, 
        onet_thai_country_m6 = ${connection.escape(data.onet_thai_country_m6)}, 
        onet_math_country_m6 = ${connection.escape(data.onet_math_country_m6)}, 
        onet_science_country_m6 = ${connection.escape(
          data.onet_science_country_m6
        )}, 
        onet_english_country_m6 = ${connection.escape(
          data.onet_english_country_m6
        )}, 
        onet_social_country_m6 = ${connection.escape(
          data.onet_social_country_m6
        )}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE onet_table_uuid = ${connection.escape(data.onet_table_uuid)}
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

Task.deleteOnetById = function deleteOnetById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${
      db["base"]
    }.tb_onet WHERE onet_table_uuid = ${connection.escape(
      data.onet_table_uuid
    )}`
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
