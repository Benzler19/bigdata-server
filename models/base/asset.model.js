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
Task.getAssetBy = function getAssetBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  return new Promise((resolve, reject) => {
    var str_uuids = ""
    var str_is_edu = ""
    if (data.is_edu == true) {
      str_is_edu = `AND tb1.is_edu = ${connection.escape(data.is_edu)}`
    }
    if (data.is_edu == false) {
      str_is_edu = `AND tb1.is_edu = ${connection.escape(
        data.is_edu
      )}        ${mTools.getCondition(school_table_uuid)}
            ${mTools.getCheckCondition(check_school_table_uuid)}`
    }
    if (data.uuids) {
      str_uuids = `AND tb1.asset_table_uuid IN (${data.uuids
        .map((id) => connection.escape(id))
        .join(", ")})`
    }
    let sql =
      `
        SELECT * FROM ${db["base"]}.tb_asset AS tb1 
        where 1 
        ` +
      str_is_edu +
      str_uuids +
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

Task.getAssetById = function getAssetById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT * FROM ${db["base"]}.tb_asset AS tb1 
        WHERE tb1.asset_table_uuid = 
        ${connection.escape(data.asset_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertAsset = function insertAsset(data, connection) {
  return new Promise((resolve, reject) => {
    const asset_table_uuid = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_asset 
        (
            asset_table_uuid, asset_code_school, asset_code_name, asset_code_year, asset_code_no, 
            asset_price, asset_budget_source, asset_position, asset_note, asset_name, budget_year,
            amount, asset_type, staff_table_uuid, school_table_uuid, asset_status, 
            purchase_date, staff_edu_name, is_edu, is_active, create_date, 
            create_by
        ) 
        VALUES (
            ${connection.escape(asset_table_uuid)},
            ${connection.escape(data.asset_code_school)}, 
            ${connection.escape(data.asset_code_name)}, 
            ${connection.escape(data.asset_code_year)}, 
            ${connection.escape(data.asset_code_no)}, 
            ${connection.escape(data.asset_price)}, 
            ${connection.escape(data.asset_budget_source)}, 
            ${connection.escape(data.asset_position)}, 
            ${connection.escape(data.asset_note)}, 
            ${connection.escape(data.asset_name)}, 
            ${connection.escape(data.budget_year)},
            ${connection.escape(data.amount)},
            ${connection.escape(data.asset_type)}, 
            ${connection.escape(data.staff_table_uuid)}, 
            ${connection.escape(data.school_table_uuid)},
            ${connection.escape(data.asset_status)}, 
            ${connection.escape(data.purchase_date)}, 
            ${connection.escape(data.staff_edu_name)}, 
            ${connection.escape(data.is_edu)}, 
            true,
            now(),
            ${connection.escape(data.create_by)}
            )`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({
          data: { insertId: res.insertId },
          asset_table_uuid: asset_table_uuid,
          require: true,
        })
      }
    })
  })
}

Task.updateAssetById = function updateAssetById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_asset SET 
        asset_code_school = ${connection.escape(data.asset_code_school)}, 
        asset_code_name = ${connection.escape(data.asset_code_name)}, 
        asset_code_year = ${connection.escape(data.asset_code_year)}, 
        asset_code_no = ${connection.escape(data.asset_code_no)}, 
        asset_price = ${connection.escape(data.asset_price)}, 
        asset_budget_source = ${connection.escape(data.asset_budget_source)}, 
        asset_position = ${connection.escape(data.asset_position)}, 
        asset_note = ${connection.escape(data.asset_note)}, 
        asset_name = ${connection.escape(data.asset_name)}, 
        budget_year = ${connection.escape(data.budget_year)}, 
        amount = ${connection.escape(data.amount)}, 
        asset_type = ${connection.escape(data.asset_type)}, 
        staff_table_uuid = ${connection.escape(data.staff_table_uuid)},
        school_table_uuid = ${connection.escape(data.school_table_uuid)}, 
        asset_status = ${connection.escape(data.asset_status)}, 
        purchase_date = ${connection.escape(data.purchase_date)}, 
        staff_edu_name = ${connection.escape(data.staff_edu_name)}, 
        is_edu = ${connection.escape(data.is_edu)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE asset_table_uuid = ${connection.escape(data.asset_table_uuid)}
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

Task.deleteAssetById = function deleteAssetById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${
      db["base"]
    }.tb_asset WHERE asset_table_uuid = ${connection.escape(
      data.asset_table_uuid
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
