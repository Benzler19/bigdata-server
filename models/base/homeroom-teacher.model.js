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
Task.getHomeroomTeacherBy = function getHomeroomTeacherBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  return new Promise((resolve, reject) => {
    let str_classroom = ""
    let str_date = ""

    if (data.classroom_table_uuid && data.classroom_table_uuid != "") {
      str_classroom = `AND tb1.classroom_table_uuid = 
          ${connection.escape(data.classroom_table_uuid)}`
    }

    if (data.date && data.date != "") {
      str_date = `AND tb1.create_date = 
          ${connection.escape(data.date)}`
    }

    let sql =
      `
    SELECT * FROM ${db["base"]}.tb_homeroom_teacher AS tb1 
    where 1 
    ` +
      str_classroom +
      str_date 
      +` 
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

Task.getHomeroomTeacherById = function getHomeroomTeacherById(
  data,
  connection
) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT * FROM ${
      db["base"]
    }.tb_homeroom_teacher AS tb WHERE homeroom_teacher_table_uuid = 
        ${connection.escape(data.homeroom_teacher_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertHomeroomTeacher = function insertHomeroomTeacher(data, connection) {
  return new Promise((resolve, reject) => {
    const homeroom_teacher_table_uuid = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_homeroom_teacher 
        (homeroom_teacher_table_uuid, school_table_uuid, check_time_data, classroom_table_uuid, 
            is_active, create_date, create_by ) 
        VALUES (
            ${connection.escape(homeroom_teacher_table_uuid)},
            ${connection.escape(data.school_table_uuid)},
            ${connection.escape(data.check_time_data)},
            ${connection.escape(data.classroom_table_uuid)},
            true,
            ${connection.escape(data.create_date)},
            ${connection.escape(data.create_by)}
            )`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({
          data: { insertId: homeroom_teacher_table_uuid },
          require: true,
        })
      }
    })
  })
}

Task.updateHomeroomTeacherById = function updateHomeroomTeacherById(
  data,
  connection
) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_homeroom_teacher SET 
      school_table_uuid = ${connection.escape(data.school_table_uuid)}, 
      check_time_data = ${connection.escape(data.check_time_data)},
      classroom_table_uuid = ${connection.escape(data.classroom_table_uuid)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE homeroom_teacher_table_uuid = ${connection.escape(
          data.homeroom_teacher_table_uuid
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

Task.deleteHomeroomTeacherById = function deleteHomeroomTeacherById(
  data,
  connection
) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${
      db["base"]
    }.tb_homeroom_teacher WHERE homeroom_teacher_table_uuid = ${connection.escape(
      data.homeroom_teacher_table_uuid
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

Task.getHomeroomStudentBy = function getHomeroomStudentBy(data, connection) {
  return new Promise((resolve, reject) => {
    let str_classroom = ""
    if (data.classroom_table_uuid && data.classroom_table_uuid != "") {
      str_classroom = `AND tb1.classroom_table_uuid = 
            ${connection.escape(data.classroom_table_uuid)}`
    }
    let sql =
      `
                    SELECT 
                    tb1.*,
                    tb2.classroom_name,
                    tb2.school_table_uuid
                    FROM ${db["base"]}.tb_student AS tb1
                    LEFT JOIN ${db["base"]}.tb_classroom AS tb2 ON tb1.classroom_table_uuid  = tb2.classroom_table_uuid
                    WHERE 1
                    AND student_status IN ("1" , "2" , "3")
                ` +
      str_classroom +
      `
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
