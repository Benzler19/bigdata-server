const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")
const Task = function (Task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools")
const schoolUUIDHelper = require("../../shared/tools/schoolUUIDHelper")
Task.getAwardBy = function getAwardBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  return new Promise((resolve, reject) => {
    var str_award_status = ""
    var str_uuids = ""
    var str_uuids_school = ""
    if (data.award_status) {
      str_award_status = `AND tb1.award_status = ${connection.escape(
        data.award_status
      )}`
    }
    if (data.uuids) {
      str_uuids = `AND tb1.award_table_uuid IN (${data.uuids
        .map((id) => connection.escape(id))
        .join(", ")})`
    }
    if (data.uuids_school) {
        str_uuids_school = `AND tb1.school_table_uuid = "${data.uuids_school}" AND tb1.award_status = "1"`
      }
    let sql =
      `
        SELECT 
        tb1.*,
        tb2.year_class_name
        FROM ${db["base"]}.tb_award AS tb1 
        LEFT JOIN tb_year_class AS tb2 ON tb1.year_class_table_uuid = tb2.year_class_table_uuid
        WHERE 1  
        ` +
      str_award_status +
      str_uuids +
      str_uuids_school +
      ` 
      
        ${mTools.getCondition(school_table_uuid)}
        ${mTools.getCheckCondition(check_school_table_uuid)}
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

Task.getAwardById = function getAwardById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT * FROM ${
      db["base"]
    }.tb_award AS tb WHERE award_table_uuid = ${connection.escape(
      data.award_table_uuid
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

Task.insertAward = function insertAward(data, connection) {
  return new Promise((resolve, reject) => {
    const award_table_uuid = data.award_table_uuid != "" && data.award_table_uuid ? data.award_table_uuid : uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_award 
        (
          award_table_uuid, award_project_name, award_name, award_level, recipient, 
          award_day, year_class_table_uuid, award_type, award_status, location, 
          responsible_person, description, school_table_uuid, is_active, create_date, 
          create_by
        ) 
        VALUES (
            ${connection.escape(award_table_uuid)},
            ${connection.escape(data.award_project_name)},
            ${connection.escape(data.award_name)},
            ${connection.escape(data.award_level)},
            ${connection.escape(data.recipient)},
            ${connection.escape(data.award_day)},
            ${connection.escape(data.year_class_table_uuid)},
            ${connection.escape(data.award_type)},
            ${connection.escape(data.award_status)},
            ${connection.escape(data.location)},
            ${connection.escape(data.responsible_person)},
            ${connection.escape(data.description)},
            ${connection.escape(data.school_table_uuid)},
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

Task.updateAwardById = function updateAwardById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_award SET 
        award_project_name = ${connection.escape(data.award_project_name)},
        award_name = ${connection.escape(data.award_name)},
        award_level = ${connection.escape(data.award_level)},
        recipient = ${connection.escape(data.recipient)},
        award_day = ${connection.escape(data.award_day)},
        year_class_table_uuid = ${connection.escape(data.year_class_table_uuid)},
        award_type = ${connection.escape(data.award_type)},
        award_status = ${connection.escape(data.award_status)},
        location = ${connection.escape(data.location)},
        responsible_person = ${connection.escape(data.responsible_person)},
        description = ${connection.escape(data.description)},
        school_table_uuid = ${connection.escape(data.school_table_uuid)},
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE award_table_uuid = ${connection.escape(data.award_table_uuid)}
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

Task.deleteAwardById = function deleteAwardById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${
      db["base"]
    }.tb_award WHERE award_table_uuid = ${connection.escape(
      data.award_table_uuid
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
