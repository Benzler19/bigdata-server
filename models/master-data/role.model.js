const db = require("../../configs/db.json")
const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper'); 
Task.getRoleBy = function getRoleBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
  return new Promise((resolve, reject) => {
    let condition = ""
    if (data.school_table_uuid != "" && data.school_table_uuid != undefined)
      condition += `AND school_table_uuid = ${connection.escape(data.school_table_uuid)}`
    if (data.school_group_table_uuid != "" && data.school_group_table_uuid != undefined)
      condition += `AND school_group_table_uuid = ${connection.escape(data.school_group_table_uuid)}`
      
    let sql = `SELECT tb1.* ,
                COALESCE((SELECT school_name FROM ${db['base']}.tb_school as tb2 WHERE tb2.school_table_uuid = tb1.school_table_uuid),NULL) as school_name
                FROM ${db["base"]}.tb_role AS tb1 
                WHERE true 
                ${mTools.getCondition(school_table_uuid)}
                ${mTools.getCheckCondition(check_school_table_uuid)}
                OR school_table_uuid is NUll
                ${condition}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.getRoleById = function getRoleById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT *,
    IFNULL((SELECT school_name FROM ${db["base"]}.tb_school WHERE ${db["base"]}.tb_school.school_table_uuid = tb.school_table_uuid ),null) as school_name
    FROM ${db["base"]}.tb_role AS tb 
    WHERE role_id = ${connection.escape(data.role_id)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertRole = function insertRole(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `INSERT INTO ${db["base"]}.tb_role 
                SET
                role_name = ${connection.escape(data.role_name)},
                school_table_uuid = ${connection.escape(data.school_table_uuid)}
            `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: { insertId: res.insertId }, require: true })
      }
    })
  })
}

Task.updateRoleById = function updateRoleById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_role SET 
        role_name = ${connection.escape(data.role_name)}
        WHERE role_id = ${connection.escape(data.role_id)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.deleteRoleById = function deleteRoleById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_role WHERE role_id = '${data.role_id}'`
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
