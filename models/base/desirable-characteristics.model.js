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
Task.getDesirableCharacteristicsBy = function getDesirableCharacteristicsBy(
  data,
  connection
) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
    let sql = `
    SELECT * FROM ${db["base"]}.tb_desirable_characteristics AS tb1 
    where 1 ${mTools.getCondition(school_table_uuid)}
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

Task.getDesirableCharacteristicsById = function getDesirableCharacteristicsById(
  data,
  connection
) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT * FROM ${
      db["base"]
    }.tb_desirable_characteristics AS tb WHERE desirable_characteristics_table_uuid = 
        ${connection.escape(data.desirable_characteristics_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertDesirableCharacteristics = function insertDesirableCharacteristics(
  data,
  connection
) {
  return new Promise((resolve, reject) => {
    const desirable_characteristics_table_uuid = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_desirable_characteristics 
        (desirable_characteristics_table_uuid, desirable_characteristics_name, level, description, 
            school_table_uuid,desirable_characteristicscol_status, is_active, create_date, create_by ) 
        VALUES (
            ${connection.escape(desirable_characteristics_table_uuid)},
            ${connection.escape(data.desirable_characteristics_name)},
            ${connection.escape(data.level)},
            ${connection.escape(data.description)},
            ${connection.escape(data.school_table_uuid)},
            ${connection.escape(data.desirable_characteristicscol_status)},
            ${connection.escape(data.is_active)},
            now(),
            ${connection.escape(data.create_by)}
            )`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({
          data: { insertId: desirable_characteristics_table_uuid },
          require: true,
        })
      }
    })
  })
}

Task.updateDesirableCharacteristicsById =
  function updateDesirableCharacteristicsById(data, connection) {
    return new Promise((resolve, reject) => {
      let sql = `UPDATE ${db["base"]}.tb_desirable_characteristics SET 
        desirable_characteristics_name = ${connection.escape(
          data.desirable_characteristics_name
        )}, 
        level = ${connection.escape(data.level)},
        description = ${connection.escape(data.description)}, 
        school_table_uuid = ${connection.escape(data.school_table_uuid)},
        desirable_characteristicscol_status = ${connection.escape(data.desirable_characteristicscol_status)},
        is_active = ${connection.escape(data.is_active)},
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE desirable_characteristics_table_uuid = ${connection.escape(
          data.desirable_characteristics_table_uuid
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

Task.deleteDesirableCharacteristicsById =
  function deleteDesirableCharacteristicsById(data, connection) {
    return new Promise((resolve, reject) => {
      let sql = `DELETE FROM ${
        db["base"]
      }.tb_desirable_characteristics WHERE desirable_characteristics_table_uuid = ${connection.escape(
        data.desirable_characteristics_table_uuid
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

Task.getDesirableCharacteristicsWithBehaviorBy =
  function getDesirableCharacteristicsWithBehaviorBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
      let sql = `SELECT
        tb1.*,
        SUM(tb2.credit) AS sum_credit, SUM(tb2.full_score) AS sum_full_score
      FROM
        ${db["base"]}.tb_desirable_characteristics AS tb1
      LEFT JOIN
        tb_behavior AS tb2
      ON
        tb1.desirable_characteristics_table_uuid = tb2.desirable_characteristics_table_uuid
        where tb1.is_active
        ${mTools.getCondition(school_table_uuid)}
        ${mTools.getCheckCondition(check_school_table_uuid)}
      GROUP BY
        tb1.desirable_characteristics_table_uuid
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
