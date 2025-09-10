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
Task.getLessonLearnedBy = function getLessonLearnedBy(data, connection) {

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
        str_school_group = `AND tb3.school_group_table_uuid IN (${data.parcelObject.school_group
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
      str_data = `AND tb3.school_group_table_uuid IN (${data.data
        .map((id) => connection.escape(id))
        .join(", ")})`
    }
    let sql = `
                SELECT tb1.*
                FROM ${db["base"]}.tb_lesson_learned AS tb1
                LEFT JOIN ${
                  db["base"]
                }.tb_school AS tb2 ON tb1.school_table_uuid COLLATE utf8mb4_general_ci = tb2.school_table_uuid
                LEFT JOIN ${
                  db["base"]
                }.tb_school_group AS tb3 ON tb2.school_group_table_uuid = tb3.school_group_table_uuid
                WHERE 1
                `+  
                str_school_group +
                str_school_table +
                str_data
                +`
                ${mTools.getCondition(school_table_uuid)}
                ${mTools.getCheckCondition(check_school_table_uuid)}
                ORDER BY tb1.create_date DESC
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

Task.getLessonLearnedById = function getLessonLearnedById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT tb1.*,
        tb3.school_group_table_uuid,
        tb3.school_group_name
        FROM ${db["base"]}.tb_lesson_learned AS tb1
        LEFT JOIN ${
          db["base"]
        }.tb_school AS tb2 ON tb1.school_table_uuid COLLATE utf8mb4_general_ci = tb2.school_table_uuid
        LEFT JOIN ${
          db["base"]
        }.tb_school_group AS tb3 ON tb2.school_group_table_uuid = tb3.school_group_table_uuid
        WHERE lesson_learned_table_uuid = 
        ${connection.escape(data.lesson_learned_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertLessonLearned = function insertLessonLearned(data, connection) {
  return new Promise((resolve, reject) => {
    const lesson_learned_table_uuid = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_lesson_learned 
        (lesson_learned_table_uuid, les_lear_name, les_lear_type, academic_year_table_uuid,file_name,file_type,file_size,file_owner,school_table_uuid, is_active, 
            create_date, create_by) 
        VALUES (
            ${connection.escape(lesson_learned_table_uuid)},
            ${connection.escape(data.les_lear_name)},
            ${connection.escape(data.les_lear_type)}, 
            ${connection.escape(data.academic_year_table_uuid)},
            ${connection.escape(data.file_name)},
            ${connection.escape(data.file_type)},
            ${connection.escape(data.file_size)},
            ${connection.escape(data.file_owner)},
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

Task.updateLessonLearnedById = function updateLessonLearnedById(
  data,
  connection
) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_lesson_learned SET 
        les_lear_name = ${connection.escape(data.les_lear_name)},
        les_lear_type = ${connection.escape(data.les_lear_type)}, 
        academic_year_table_uuid = ${connection.escape(
          data.academic_year_table_uuid
        )}, 
        file_name = ${connection.escape(data.file_name)}, 
        file_type = ${connection.escape(data.file_type)}, 
        file_size = ${connection.escape(data.file_size)}, 
        file_owner = ${connection.escape(data.file_owner)}, 
        school_table_uuid = ${connection.escape(data.school_table_uuid)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE lesson_learned_table_uuid = ${connection.escape(
          data.lesson_learned_table_uuid
        )}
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

Task.deleteLessonLearnedById = function deleteLessonLearnedById(
  data,
  connection
) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${
      db["base"]
    }.tb_lesson_learned WHERE lesson_learned_table_uuid = ${connection.escape(
      data.lesson_learned_table_uuid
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
