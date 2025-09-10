// Models/base/schedule.model.js

const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")
const Task = function (Task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools")
const schoolUUIDHelper = require("../../shared/tools/schoolUUIDHelper")

Task.getSchoolBudgetBy = function getSchoolBudgetBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  return new Promise((resolve, reject) => {
    var str_uuids = ""
    var str_school = ""
    var condition = ""
    let report = ""
    if (data.school_table_uuid) {
      str_school = `AND tb1.school_table_uuid = (${connection.escape(data.school_table_uuid)})`
    }
    if (data.uuids) {
      str_uuids = `AND tb1.school_budget_table_uuid IN (${data.uuids.map((id) => connection.escape(id)).join(", ")})`
    }
    if (data.school_in !== "" && data.school_in !== undefined && check_school_table_uuid === undefined) {
      condition = `AND tb1.school_budget_table_uuid IN (${connection.escape(data.school_in)})`
    }
    // if (data.report_case === 1) {
    //   report = `
    //   ,COALESCE((SELECT SUM(total_cost) FROM tb_public_utilities as pb WHERE tb1.school_table_uuid = pb.school_table_uuid COLLATE utf8mb4_general_ci), NULL) AS public_utilities_budget
    //   ,COALESCE((SELECT SUM(budget) FROM tb_construction_info as ci WHERE tb1.school_table_uuid = ci.school_table_uuid COLLATE utf8mb4_general_ci), NULL) AS construc_budget
    //   ,COALESCE((SELECT SUM(budget) FROM tb_pur_plan as pp WHERE tb1.school_table_uuid = pp.school_table_uuid COLLATE utf8mb4_general_ci), NULL) AS pur_plan_budget
    //   `
    // }
    let sql =
      `
                SELECT 
                tb1.*,
                tb2.school_name
                ${report}
                FROM ${db["base"]}.tb_school_budget AS tb1
                LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid = tb2.school_table_uuid
                WHERE 1
                ` +
      str_school +
      str_uuids +
      condition +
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

Task.getSchoolBudgetById = function getSchoolBudgetById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT * FROM ${db["base"]}.tb_school_budget AS tb WHERE school_budget_table_uuid = ${connection.escape(
      data.school_budget_table_uuid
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

Task.insertSchoolBudget = function insertSchoolBudget(data, connection) {
  return new Promise((resolve, reject) => {
    const school_budget_table_uuid = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_school_budget
                   (school_budget_table_uuid, school_table_uuid, school_budget_year, school_budget_type, school_budget, description ,is_active, create_date, create_by)
                   VALUES (
                              ${connection.escape(school_budget_table_uuid)},
                              ${connection.escape(data.school_table_uuid)},
                              ${connection.escape(data.school_budget_year)},
                              ${connection.escape(data.school_budget_type)},
                              ${connection.escape(data.school_budget)},
                              ${connection.escape(data.description)},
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

Task.updateSchoolBudgetById = function updateSchoolBudgetById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
            UPDATE ${db["base"]}.tb_school_budget SET
            school_budget_year = ${connection.escape(data.school_budget_year)},
            school_budget_type = ${connection.escape(data.school_budget_type)},
            school_budget = ${connection.escape(data.school_budget)},
            description = ${connection.escape(data.description)},
            school_table_uuid = ${connection.escape(data.school_table_uuid)},
            update_date = now(),
            update_by = ${connection.escape(data.update_by)}
            WHERE school_budget_table_uuid = ${connection.escape(data.school_budget_table_uuid)}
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

Task.deleteSchoolBudgetById = function deleteSchoolBudgetById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_school_budget WHERE school_budget_table_uuid = ${connection.escape(data.school_budget_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}


Task.getSchoolBudgetBySchoolAll = function getSchoolBudgetBySchoolAll(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  return new Promise((resolve, reject) => {

    let sql =
      `
                SELECT 
                tb1.*,
                tb2.school_budget
                FROM ${db["base"]}.tb_school  AS tb1
                LEFT JOIN ${db["base"]}.tb_school_budget AS tb2 ON tb1.school_table_uuid = tb2.school_table_uuid
                WHERE 1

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
