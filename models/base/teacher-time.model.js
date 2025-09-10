// models/base/teacher_time.model.js
const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")
const eNum = require("../../enum/enum")

const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}

Task.getTeacherTimeBy = function getTeacherTimeBy(data, connection) {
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
                    tb2.classroom_name
                    FROM ${db["base"]}.tb_student AS tb1
                    LEFT JOIN ${db["base"]}.tb_classroom AS tb2 ON tb1.classroom_table_uuid COLLATE utf8mb4_general_ci = tb2.classroom_table_uuid
                    WHERE 1
                    AND student_status IN ("1" , "2" , "3")
                ` +
      str_classroom +
      `
      ORDER BY tb1.student_code
      `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true, eNum: eNum })
      }
    })
  })
}

Task.getTeacherTimeBySubClass = function getTeacherTimeBySubClass(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                    SELECT *
                    FROM ${db["base"]}.tb_teacher_time 
                    WHERE 
                    subject_table_uuid = ${connection.escape(data.subject_table_uuid)} 
                    AND classroom_table_uuid = ${connection.escape(data.classroom_table_uuid)}
                `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true, eNum: eNum })
      }
    })
  })
}

Task.getTeacherTimeSubjectBy = function getTeacherTimeSubjectBy(data, connection) {
  return new Promise((resolve, reject) => {
    let str_subject = ""
    let str_classroom = ""
    let str_year_name = ""
    let str_year_term = ""
    if (data.subject_table_uuid && data.subject_table_uuid != "") {
      str_subject = `AND tb1.subject_table_uuid = 
            ${connection.escape(data.subject_table_uuid)}`
    }
    if (data.classroom_table_uuid && data.classroom_table_uuid != "") {
      str_classroom = `AND tb1.classroom_table_uuid = 
            ${connection.escape(data.classroom_table_uuid)}`
    }
    if (data.academic_year_name && data.academic_year_name != "") {
      str_year_name = `AND tb1.academic_year_name = 
            ${connection.escape(data.academic_year_name)}`
    }
    if (data.academic_year_term && data.academic_year_term != "") {
      str_year_term = `AND tb1.academic_year_term = 
            ${connection.escape(data.academic_year_term)}`
    }
    let sql =
      `
                SELECT 
                tb1.*,
                tb2.subject_name,
                tb3.classroom_table_uuid,
                tb3.classroom_name
                FROM ${db["base"]}.tb_teacher_time AS tb1
                LEFT JOIN ${db["base"]}.tb_subject AS tb2 ON tb1.subject_table_uuid COLLATE utf8mb4_general_ci = tb2.subject_table_uuid
                LEFT JOIN ${db["base"]}.tb_classroom AS tb3 ON tb1.classroom_table_uuid COLLATE utf8mb4_general_ci = tb3.classroom_table_uuid
                WHERE 1
                ` + str_subject + `
                ` + str_classroom + `
                ` + str_year_name + `
                ` + str_year_term + `
                ORDER BY 
                ISNULL(tb1.checkname_day),
                CAST(SUBSTRING_INDEX(tb1.checkname_day, '-', -1) AS SIGNED) ASC
                `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true, eNum: eNum })
      }
    })
  })
}

Task.getTeacherTimeById = function getTeacherTimeById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT * FROM ${db["base"]}.tb_teacher_time AS tb WHERE teacher_time_table_uuid = 
        ${connection.escape(data.teacher_time_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true, eNum: eNum })
      }
    })
  })
}

Task.getTeacherTimeSummaryBy = function getTeacherTimeSummaryBy(data, connection) {
  return new Promise((resolve, reject) => {
    let str_subject = "";
    let str_classroom = "";
    let str_year_name = ""
    let str_year_term = ""
    if (data.subject_table_uuid && data.subject_table_uuid !== "") {
      str_subject = `AND tb1.subject_table_uuid = ${connection.escape(data.subject_table_uuid)}`;
    }
    if (data.classroom_table_uuid && data.classroom_table_uuid !== "") {
      str_classroom = `AND tb1.classroom_table_uuid = ${connection.escape(data.classroom_table_uuid)}`;
    }
    if (data.academic_year_name && data.academic_year_name != "") {
      str_year_name = `AND tb1.academic_year_name = 
            ${connection.escape(data.academic_year_name)}`
    }
    if (data.academic_year_term && data.academic_year_term != "") {
      str_year_term = `AND tb1.academic_year_term = 
            ${connection.escape(data.academic_year_term)}`
    }
    let sql =
      `
            SELECT 
            JSON_EXTRACT(check_time_data, '$[*].first_name') AS fname,
            JSON_EXTRACT(check_time_data, '$[*].last_name') AS lname,
            JSON_EXTRACT(check_time_data, '$[*].student_table_uuid') AS student_uuid,
            JSON_EXTRACT(check_time_data, '$[*].statusStudent') AS status_std,
            tb1.*,
            tb2.subject_name,
            tb3.classroom_table_uuid,
            tb3.classroom_name
            FROM ${db["base"]}.tb_teacher_time AS tb1
            LEFT JOIN ${db["base"]}.tb_subject AS tb2 ON tb1.subject_table_uuid COLLATE utf8mb4_general_ci = tb2.subject_table_uuid
            LEFT JOIN ${db["base"]}.tb_classroom AS tb3 ON tb1.classroom_table_uuid COLLATE utf8mb4_general_ci = tb3.classroom_table_uuid
            WHERE 1
                ` +
      str_subject +
      `
                ` +
      str_classroom +
      `
      ` + str_year_name + `
      ` + str_year_term + `
                ORDER BY tb1.create_date DESC
                `;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        const resultArray = res.map((row) => {
          return {
            fname: JSON.parse(row.fname),
            lname: JSON.parse(row.lname),
            student_uuid: JSON.parse(row.student_uuid),
            status_std: JSON.parse(row.status_std),
            tb1_data: row.tb1,
            subject_name: row.subject_name,
            classroom_table_uuid: row.classroom_table_uuid,
            classroom_name: row.classroom_name,
          };
        });
        resolve({ data: resultArray, require: true });
      }
    });
  });
};




Task.insertTeacherTime = function insertTeacherTime(data, connection) {
  return new Promise((resolve, reject) => {
    teacher_time_table_uuid = uuidv4()
    let testData = JSON.stringify(data.chkStatus)
    let std_uuid = JSON.stringify(data.student_table_uuid)
    let sql = `
        INSERT INTO ${db["base"]}.tb_teacher_time
        (
          teacher_time_table_uuid,classroom_table_uuid, subject_table_uuid, check_time_data, student_table_uuid, 
          academic_year_name,
          academic_year_term,
          checkname_time,
          checkname_day,
          is_active, create_date, create_by
        )
        VALUES 
        (
          ${connection.escape(teacher_time_table_uuid)},
          ${connection.escape(data.classroom_table_uuid)},
          ${connection.escape(data.subject_table_uuid)},
          ${connection.escape(testData)},
          ${connection.escape(std_uuid)},
          ${connection.escape(data.academic_year_name)},
          ${connection.escape(data.academic_year_term)},
          ${connection.escape(data.checkname_time)},
          ${connection.escape(data.checkname_day)},
          true, 
          now(),
          ${connection.escape(data.create_by)}
        );`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: [], require: true })
      }
    })
  })
}

Task.updateTeacherTimeById = function updateTeacherTimeById(data, connection) {
  return new Promise((resolve, reject) => {
    teacher_time_table_uuid = uuidv4()
    let testData = JSON.stringify(data.chkStatus)
    let std_uuid = JSON.stringify(data.student_table_uuid)
    let sql = `
        UPDATE ${db["base"]}.tb_teacher_time SET 
        classroom_table_uuid = ${connection.escape(data.classroom_table_uuid)}, 
        subject_table_uuid = ${connection.escape(data.subject_table_uuid)}, 
        check_time_data = ${connection.escape(testData)},
        checkname_time = ${connection.escape(data.checkname_time)},
        checkname_day = ${connection.escape(data.checkname_day)},
        student_table_uuid = ${connection.escape(std_uuid)},
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE teacher_time_table_uuid = ${connection.escape(data.teacher_time_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.deleteTeacherTimeById = function deleteTeacherTimeById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_teacher_time WHERE teacher_time_table_uuid = ${connection.escape(data.teacher_time_table_uuid)}`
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
