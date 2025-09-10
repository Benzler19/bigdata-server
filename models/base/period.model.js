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
const { secret } = require("../../configs/app")

Task.getPeriodBy = function getPeriodBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
  const check_year_term = schoolUUIDHelper.getCheckYearTermUUID()
  return new Promise((resolve, reject) => {
    let str_year_term = ""
    if(check_year_term){
      const year_term = check_year_term.substring(5, 1)
      str_year_term = `AND tb1.create_date LIKE ('%${year_term}%')`
    }
    let sql = `
        SELECT * FROM ${db["base"]}.tb_period AS tb1 
        where 1 
        `+ str_year_term + `
        ${mTools.getCondition(school_table_uuid)}
        ${mTools.getCheckCondition(check_school_table_uuid)}
      `;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.getPeriodById = function getPeriodById(data, connection) {
  const check_year_term = schoolUUIDHelper.getCheckYearTermUUID()
  return new Promise((resolve, reject) => {
    let condition = ''
    let room_code = ''
    let table = ''
    let select = ''
    let str_year_term = ""
    let str_period_type = ""
    if (data.schedule_table_uuid && data.schedule_table_uuid !== undefined) {
      condition += `AND tb1.schedule_table_uuid = ${connection.escape(data.schedule_table_uuid)}`
      table += `INNER JOIN ${db['base']}.tb_schedule as tb2 on tb1.schedule_table_uuid = tb2.schedule_table_uuid`

    }
    if(data.secret_code === 1) {
      select += `,IFNULL( (SELECT classroom_name FROM ${db['base']}.tb_classroom WHERE tb1.classroom_table_uuid = tb_classroom.classroom_table_uuid),'') as classroom_name`
      table += `INNER JOIN ${db['base']}.tb_schedule as tb2 on tb1.schedule_table_uuid = tb2.schedule_table_uuid`
      condition += `AND period_type = 1`
    }
    if (data.staff_table_uuid && data.staff_table_uuid !== undefined) {
      condition += `AND first_teacher = ${connection.escape(data.staff_table_uuid)} OR sec_teacher = ${connection.escape(data.staff_table_uuid)}`
      table += `INNER JOIN ${db['base']}.tb_schedule as tb2 on tb1.schedule_table_uuid = tb2.schedule_table_uuid`
      select += `,IFNULL( (SELECT classroom_name FROM ${db['base']}.tb_classroom WHERE tb1.classroom_table_uuid = tb_classroom.classroom_table_uuid),'') as classroom_name`
    }
    if (data.room_code && data.room_code !== undefined) {
      room_code = `AND period_room = ${connection.escape(data.room_code)}`
      table += `INNER JOIN ${db['base']}.tb_schedule as tb2 on tb1.schedule_table_uuid = tb2.schedule_table_uuid`
    }
    if(check_year_term){
      const academic_year = check_year_term.substring(5, 1)
      const academic_year_term = check_year_term.substring(6,7)
      str_year_term = `AND tb3.academic_year_name = ${academic_year} AND tb3.academic_year_term = ${academic_year_term}`
    }
    if(data.period_type){
      str_period_type = `AND tb1.period_type = "${data.period_type}"`
    }
    let sql = `SELECT 
                tb1.*${select},
                COALESCE((SELECT staff_table_uuid FROM tb_staff WHERE tb1.first_teacher = staff_table_uuid), NULL) AS first_teacher,
                COALESCE((SELECT staff_table_uuid FROM tb_staff WHERE tb1.sec_teacher = staff_table_uuid), NULL) AS sec_teacher,
                tb2.academic_year_table_uuid,
                tb3.academic_year_name,
                tb3.academic_year_term
                FROM ${db["base"]}.tb_period AS tb1 ${table} 
                LEFT JOIN ${db['base']}.tb_academic_year as tb3 on tb2.academic_year_table_uuid = tb3.academic_year_table_uuid
                WHERE true
                ${str_year_term}
                ${str_period_type}
                ${condition} 
                ${room_code}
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

Task.insertPeriod = function insertPeriod(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = ""
    data.periods?.map((item) => {
      item?.map((val) => {
        let period_table_uuid = uuidv4()
        sql += `
      INSERT INTO ${db["base"]}.tb_period 
      (
        period_table_uuid,
        period_id, 
        schedule_table_uuid,
        day_id,
        period_amount, 
        subject_code,
        subject_name,
        first_teacher,
        sec_teacher,
        school_table_uuid,
        classroom_table_uuid,
        subject_table_uuid,
        period_room,
        period_type,
        create_date
      )
      VALUES 
      (
        ${connection.escape(period_table_uuid)}, 
        ${connection.escape(val.period_id)}, 
        ${connection.escape(data.schedule_table_uuid)}, 
        ${connection.escape(val.day_id)}, 
        ${connection.escape(val.period_amount)}, 
        ${connection.escape(val.subject_code)}, 
        ${connection.escape(val.subject_name)},
        ${connection.escape(val.first_teacher)},
        ${connection.escape(val.sec_teacher)},
        ${connection.escape(data.school_table_uuid)},
        ${connection.escape(data.classroom_table_uuid)},
        ${connection.escape(val.subject_table_uuid)},
        ${connection.escape(val.period_room)},
        ${connection.escape(val.period_type)},
        DATE_ADD(NOW(), INTERVAL 543 YEAR)
      );`
      })
    })
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: [], require: true })
      }
    })
  })
}

Task.updatePeriodById = function updatePeriodById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = ""
    
    data.periods?.map((item) => {
      item?.map((val) => {
        let period_table_uuid = val.period_table_uuid || uuidv4()
        sql += `
                INSERT INTO ${db["base"]}.tb_period (
                  period_table_uuid,
                  period_id,
                  schedule_table_uuid,
                  day_id,
                  period_amount,
                  subject_code,
                  subject_name,
                  first_teacher,
                  sec_teacher,
                  school_table_uuid,
                  classroom_table_uuid,
                  subject_table_uuid,
                  period_room,
                  period_type,
                  create_date

                ) VALUES (
                  ${connection.escape(period_table_uuid)},
                  ${connection.escape(val.period_id)},
                  ${connection.escape(data.schedule_table_uuid)},
                  ${connection.escape(val.day_id)},
                  ${connection.escape(val.period_amount)},
                  ${connection.escape(val.subject_code)},
                  ${connection.escape(val.subject_name)},
                  ${connection.escape(val.first_teacher)},
                  ${connection.escape(val.sec_teacher)},
                  ${connection.escape(val.school_table_uuid)},
                  ${connection.escape(data.classroom_table_uuid)},
                  ${connection.escape(val.subject_table_uuid)},
                  ${connection.escape(val.period_room)},
                  ${connection.escape(val.period_type)},
                  DATE_ADD(NOW(), INTERVAL 543 YEAR)
                )
                ON DUPLICATE KEY UPDATE
                  subject_code = VALUES(subject_code),
                  subject_name = VALUES(subject_name),
                  first_teacher = VALUES(first_teacher),
                  sec_teacher = VALUES(sec_teacher),
                  school_table_uuid = VALUES(school_table_uuid),
                  classroom_table_uuid = VALUES(classroom_table_uuid),
                  subject_table_uuid = VALUES(subject_table_uuid),
                  period_room = VALUES(period_room),
                  period_type = VALUES(period_type);
    `
      })
    })
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.deletePeriodById = function deletePeriodById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]
      }.tb_period WHERE schedule_table_uuid = ${connection.escape(
        data.schedule_table_uuid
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
