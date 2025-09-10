// models/base/activity.model.js
const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")

const task = function (Task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}

task.getTempleBy = function getTempleBy(data, connection) {
  return new Promise((resolve, reject) => {
    var str_uuids = ""
    let condition = ""
    if (data.uuids) {
      str_uuids = `AND tb1.temple_table_uuid IN (${data.uuids.map((id) => connection.escape(id)).join(", ")})`
    }
    let sql =
      `
                SELECT 
                tb1.*,
                tb3.name_th AS amphures_name,
                tb4.name_th AS tambons_name,
                tb5.name_th AS provinces_name
                FROM ${db["base"]}.tb_temple AS tb1 
                LEFT JOIN ${db["base"]}.tb_address AS tb2 ON tb1.address_table_uuid = tb2.address_table_uuid
                LEFT JOIN ${db["base"]}.tb_amphures AS tb3 ON tb2.distrist_table_uuid = tb3.id 
                LEFT JOIN ${db["base"]}.tb_tambons AS tb4 ON tb2.sub_district_table_uuid = tb4.id
                LEFT JOIN ${db["base"]}.tb_provinces AS tb5 ON tb3.province_id = tb5.id
                WHERE 1
                ` +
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

task.getTempleById = function getTempleById(data, connection) {
  return new Promise((resolve, reject) => {
    let condition = ''
    if (data.temple_table_uuid != "" && data.temple_table_uuid !== undefined) {
        condition = `tb1.temple_table_uuid = ${connection.escape(data.temple_table_uuid)}`
    }
    if (data.temple_in != "" && data.temple_in !== undefined) {
        condition = `tb1.temple_table_uuid IN (${connection.escape(data.temple_in)})`
    }
    let sql = `
                SELECT 
                tb1.*,
                COALESCE((SELECT name_th FROM ${db['base']}.tb_amphures WHERE tb_amphures.id = tb2.distrist_table_uuid),null) as amphures_name,
                COALESCE((SELECT name_th FROM ${db['base']}.tb_tambons  WHERE tb_tambons.id = tb2.sub_district_table_uuid),null) as tambons_name,
                tb2.distrist_table_uuid,
                tb2.sub_district_table_uuid
                FROM ${db["base"]}.tb_temple AS tb1 
                LEFT JOIN ${db["base"]}.tb_address AS tb2 ON tb1.address_table_uuid = tb2.address_table_uuid
                WHERE ${condition}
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

task.insertTemple = function insertTemple(data, connection) {
  return new Promise((resolve, reject) => {
    const temple_table_uuid = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_temple 
        (temple_table_uuid, temple_name, address_table_uuid, temple_type, description, school_table_uuid, 
            is_active, create_date, create_by) 
        VALUES (
            ${connection.escape(temple_table_uuid)},
            ${connection.escape(data.temple_name)}, 
            ${connection.escape(data.address_table_uuid)}, 
            ${connection.escape(data.temple_type)},
            ${connection.escape(data.description)},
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

task.updateTempleById = function updateTempleById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_temple SET 
        temple_name = ${connection.escape(data.temple_name)}, 
        address_table_uuid = ${connection.escape(data.address_table_uuid)}, 
        temple_type = ${connection.escape(data.temple_type)}, 
        description = ${connection.escape(data.description)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)},
        school_table_uuid = ${connection.escape(data.school_table_uuid)}
        WHERE temple_table_uuid = ${connection.escape(data.temple_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

task.deleteTempleById = function deleteTempleById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_temple WHERE temple_table_uuid = ${connection.escape(data.temple_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

module.exports = task
