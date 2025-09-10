// Models/base/ScheduleTime.model.js

const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")
const Task = function (Task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools")
const schoolUUIDHelper = require("../../shared/tools/schoolUUIDHelper")

// Task.getScheduleTimeBy = function getScheduleTimeBy(data, connection) {
//     const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
//     const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
//     return new Promise((resolve, reject) => {
//         let sql = `
//         SELECT * FROM ${db["base"]}.tb_ScheduleTime AS tb1
//         where 1 ${mTools.getCondition(school_table_uuid)}
//         ${mTools.getCheckCondition(check_school_table_uuid)}
//         `;
//         connection.query(sql, (err, res) => {
//             if (err) {
//                 reject({ data: [], require: false, err: err });
//             } else {
//                 resolve({ data: res, require: true });
//             }
//         });
//     });
// };

Task.getScheduleTimeBy = function getScheduleTimeBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT 
                tb1.*,
                tb2.school_name
                FROM ${db["base"]}.tb_schedule_time AS tb1
                LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid COLLATE utf8mb4_general_ci = tb2.school_table_uuid
                WHERE 1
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

Task.getScheduleTimeById = function getScheduleTimeById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT * FROM ${db["base"]}.tb_schedule_time AS tb WHERE school_table_uuid = ${connection.escape(data.school_table_uuid)} ORDER BY period`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertScheduleTime = function insertScheduleTime(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = ''
    data.timeSchedule.map((item) => {
      const schedule_time_table_uuid = uuidv4()
      sql += `
              INSERT INTO ${db["base"]}.tb_schedule_time SET
                  period = ${connection.escape(item.period)},
                  time = ${connection.escape(item.time)},
                  school_table_uuid  = ${connection.escape(data.school_table_uuid)},
                  schedule_time_table_uuid = ${connection.escape(schedule_time_table_uuid)};
                   `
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

Task.updateScheduleTimeById = function updateScheduleTimeById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = ''
    data.timeSchedule.map((item) => {
      sql +=  `
            UPDATE ${db["base"]}.tb_schedule_time SET
            period = ${connection.escape(item.period)},
            time = ${connection.escape(item.time)}
            WHERE schedule_time_table_uuid = ${connection.escape(item.schedule_time_table_uuid)};
        `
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

Task.deleteScheduleTimeById = function deleteScheduleTimeById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_schedule_time WHERE school_table_uuid = ${connection.escape(data.school_table_uuid)}`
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
