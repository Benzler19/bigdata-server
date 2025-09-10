const db = require("../../configs/db.json")
const bcrypt = require("bcrypt")
const { v4: uuidv4 } = require("uuid")
const saltRounds = 10
const mTools = require("../../shared/tools/tools")
const schoolUUIDHelper = require("../../shared/tools/schoolUUIDHelper")

const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}

Task.checkLogin = function checkLogin(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                  SELECT *,
                  IFNULL((SELECT role_name FROM ${db["base"]}.tb_role WHERE tb_role.role_id = tb.role_id), NULL) as role_name,
                  CASE
                      WHEN tb_staff.user_id IS NOT NULL THEN tb_staff.school_table_uuid
                      ELSE (SELECT school_table_uuid FROM ${db["base"]}.tb_student WHERE tb_student.user_id = tb.user_table_uuid)
                  END as school_table_uuid
                  FROM ${db["base"]}.tb_user AS tb
                  LEFT JOIN ${db["base"]}.tb_staff  ON tb.user_table_uuid = tb_staff.user_id
                  LEFT JOIN ${db["base"]}.tb_student ON tb.user_table_uuid = tb_student.user_id
                  WHERE username = ${connection.escape(data.username)};
              `
    connection.query(sql, function (err, res) {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        if (res.length === 0) {
          resolve({ data: [], require: false, err: "User not found" })
        } else {
          const hashedPassword = res[0].password
          bcrypt.compare(data.password, hashedPassword, function (err, match) {
            if (err) {
              reject({ data: [], require: false, err: err })
            } else if (!match) {
              resolve({ data: [], require: false, err: "Incorrect password" })
            } else {
              res[0].password = ""
              resolve({ data: res, require: true })
            }
          })
        }
      }
    })
  })
}

Task.checkUser = function checkUser(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT *
               FROM ${db["base"]}.tb_user AS tb
               WHERE username = ${connection.escape(data.username)}`
    connection.query(sql, function (err, res) {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertUser = function insertUser(data, connection) {
  return new Promise((resolve, reject) => {
    const user_table_uuid = uuidv4()
    let condition = ""
    if (data.role_id >= 3 && data.role_id <= 5) {
      condition = `UPDATE ${db["base"]}.tb_staff SET
                    user_id = ${connection.escape(user_table_uuid)}
                    WHERE staff_table_uuid = ${connection.escape(data.user_selected)}`
    } else if (data.role_id == 6) {
      condition = `UPDATE ${db["base"]}.tb_student SET
                    user_id = ${connection.escape(user_table_uuid)}
                    WHERE student_table_uuid = ${connection.escape(data.user_selected)}`
    } else if (data.role_id == 35) {
      condition = `UPDATE ${db["base"]}.tb_staff SET
      user_id = ${connection.escape(user_table_uuid)}
      WHERE staff_table_uuid = ${connection.escape(data.user_selected)}`
    } else if (data.role_id >= 36) {
      condition = `UPDATE ${db["base"]}.tb_staff SET
      user_id = ${connection.escape(user_table_uuid)}
      WHERE staff_table_uuid = ${connection.escape(data.user_selected)}`
    }
    bcrypt.hash(data.password, saltRounds, function (err, hashedPassword) {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        let sql = `INSERT INTO ${db["base"]}.tb_user (
          user_table_uuid, username, password, role_id, user_status,
          is_active, create_date, create_by, description,school_table_uuid
          )
                   VALUES ( 
                    ${connection.escape(user_table_uuid)},
                    ${connection.escape(data.username)}, 
                    ${connection.escape(hashedPassword)},
                    ${connection.escape(data.role_id)},
                    ${connection.escape(data.user_status)},
                    true,
                    now(),
                    ${connection.escape(data.create_by)},
                    ${connection.escape(data.description)},
                    ${connection.escape(data.school_table_uuid)}
                    
                    );
                    
                    ${condition}`
        connection.query(sql, function (err, res) {
          if (err) {
            reject({ data: [], require: false, err: err })
          } else {
            resolve({ data: { insertId: user_table_uuid }, require: true })
          }
        })
      }
    })
  })
}

Task.getUserBy = function getUserBy(data, connection) {
  return new Promise((resolve, reject) => {
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()

    let sql = `
          SELECT 
          tb1.*,
          tb2.role_name,
          IFNULL((SELECT school_name FROM ${db["base"]}.tb_school where tb_school.school_table_uuid = tb1.school_table_uuid),null) as school_name
          FROM ${db["base"]}.tb_user AS tb1
          LEFT JOIN ${db["base"]}.tb_role AS tb2 ON tb1.role_id = tb2.role_id
          WHERE 1 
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

Task.getUserById = function getUserById(data, connection) {
  return new Promise((resolve, reject) => {
    let student = ""
    if (data.student_table_uuid != "" && data.student_table_uuid != undefined) {
      student = `OR tb1.user_table_uuid  = (SELECT user_id FROM tb_student WHERE student_table_uuid = ${connection.escape(data.student_table_uuid)} )`
    }
    if (data.staff_table_uuid != "" && data.staff_table_uuid != undefined) {
      student = `OR tb1.user_table_uuid  = (SELECT user_id FROM tb_staff WHERE staff_table_uuid = ${connection.escape(data.staff_table_uuid)} )`
    }
    let sql = `
            SELECT 
            tb1.*,
            tb2.role_name,
            IFNULL((SELECT school_name FROM ${db["base"]}.tb_school where tb_school.school_table_uuid = tb1.school_table_uuid),null) as school_name
            FROM ${db["base"]}.tb_user AS tb1
            LEFT JOIN ${db["base"]}.tb_role AS tb2 ON tb1.role_id = tb2.role_id
            WHERE 
            tb1.user_table_uuid = ${connection.escape(data.user_table_uuid)}
            ${student}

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

Task.updateUserById = function updateUserById(data, connection) {
  return new Promise((resolve, reject) => {
    bcrypt.hash(data.password, saltRounds, function (err, hashedPassword) {
      let password = ''
      if (data.password != "" && data.password !== undefined) {
        password = `password = ${connection.escape(hashedPassword)},`
      }
      let sql = `UPDATE ${db["base"]}.tb_user SET 
        username = ${connection.escape(data.username)}, 
        ${password}
        role_id = ${connection.escape(data.role_id)}, 
        user_status = ${connection.escape(data.user_status)},
        update_date = now(),
        update_by = ${connection.escape(data.update_by)},
        description = ${connection.escape(data.description)}
      WHERE user_table_uuid = ${connection.escape(data.user_table_uuid)}`
      connection.query(sql, function (err, res) {
        if (err) {
          reject({ data: [], require: false, err: err })
        } else {
          resolve({ data: res, require: true })
        }
      })
    })
  })
}
Task.deleteUserById = function deleteUserById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_user WHERE user_table_uuid = ${connection.escape(data.user_table_uuid)}`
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
