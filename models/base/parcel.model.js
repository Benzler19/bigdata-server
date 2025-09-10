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

Task.getAmountAssetBy = function getAmountAssetBy(data, connection) {
const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  return new Promise((resolve, reject) => {
    var str_school_group = ""
    var str_school_table = ""
    var str_year_table = ""
    
    if (data.data && data.data.length > 0) {
      str_school_group = `AND tb1.school_group_table_uuid IN (${data.data
      .map((id) => connection.escape(id))
      .join(", ")})`
  }
    if (data.school_table_uuid) {
      str_school_table = `AND tb1.school_table_uuid = (${connection.escape(
        data.school_table_uuid
      )})`
    }
    if (data.purchase_year) {
      str_year_table = `AND tb1.purchase_date = (${connection.escape(
        data.purchase_year
      )})`
    }
    let sql =
      `
        SELECT 
        tb1.*, 
        tb2.address_description, tb2.province_table_uuid, tb2.distrist_table_uuid, 
        tb2.sub_district_table_uuid,
        tb3.name_th AS provinces_name,
        tb4.name_th AS amphures_name,
        tb5.name_th AS tambons_name, tb5.zip_code,
        tb6.school_group_name,
	      SUM(tb7.amount) AS total_amount
        FROM ${db["base"]}.tb_school AS tb1
        LEFT JOIN ${db["base"]}.tb_address AS tb2 ON tb1.address_table_uuid = tb2.address_table_uuid
        LEFT JOIN ${db["base"]}.tb_provinces AS tb3 ON tb2.province_table_uuid = tb3.id
        LEFT JOIN ${db["base"]}.tb_amphures AS tb4 ON tb2.distrist_table_uuid = tb4.id
        LEFT JOIN ${db["base"]}.tb_tambons AS tb5 ON tb2.sub_district_table_uuid = tb5.id
        LEFT JOIN ${db["base"]}.tb_school_group AS tb6 ON tb1.school_group_table_uuid = tb6.school_group_table_uuid
        LEFT JOIN ${db["base"]}.tb_asset AS tb7 ON tb1.school_table_uuid = tb7.school_table_uuid
        WHERE 1 
        ${mTools.getCondition(school_table_uuid)}
        ${mTools.getCheckCondition(check_school_table_uuid)}
        ` +
      str_school_group +
      str_school_table +
      `
     
        GROUP BY tb1.school_table_uuid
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

Task.getAssetSchoolYear = function getAssetSchoolYear(data, connection) {
  return new Promise((resolve, reject) => {
    var str_year_group = ""
    if (data.data && data.data.length > 0) {
      str_year_group = `AND tb1.school_table_uuid IN (${data.data
      .map((id) => connection.escape(id))
      .join(", ")})`
  }
    let sql = `
              SELECT 
              DISTINCT YEAR(tb7.purchase_date) AS purchase_year, YEAR(tb7.purchase_date) + 543 AS purchase_year_th
              FROM ${db["base"]}.tb_school AS tb1
              LEFT JOIN ${db["base"]}.tb_address AS tb2 ON tb1.address_table_uuid = tb2.address_table_uuid
              LEFT JOIN ${db["base"]}.tb_provinces AS tb3 ON tb2.province_table_uuid = tb3.id
              LEFT JOIN ${db["base"]}.tb_amphures AS tb4 ON tb2.distrist_table_uuid = tb4.id
              LEFT JOIN ${db["base"]}.tb_tambons AS tb5 ON tb2.sub_district_table_uuid = tb5.id
              LEFT JOIN ${db["base"]}.tb_school_group AS tb6 ON tb1.school_group_table_uuid = tb6.school_group_table_uuid
              INNER JOIN ${db["base"]}.tb_asset AS tb7 ON tb1.school_table_uuid = tb7.school_table_uuid
              WHERE  1 
              ` +
              str_year_group +
            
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

Task.getAsset = function getAsset(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
  return new Promise((resolve, reject) => {
    var str_school_group = ""
    var str_school_table = ""
    var str_year_table = ""

    if(data.parcelObject){
      if (data.parcelObject.school_group && data.parcelObject.school_group.length > 0) {
          str_school_group = `AND tb1.school_group_table_uuid IN (${data.parcelObject.school_group
          .map((id) => connection.escape(id))
          .join(", ")})`
      }

      if (data.parcelObject.school_table && data.parcelObject.school_table.length > 0) {
        str_school_table = `AND tb1.school_table_uuid IN (${data.parcelObject.school_table
          .map((id) => connection.escape(id))
          .join(", ")})`
      }
      if (data.parcelObject.purchase_year && data.parcelObject.purchase_year.length > 0) {
        str_year_table = `AND YEAR(tb7.purchase_date) IN (${data.parcelObject.purchase_year
          .map((id) => `'${connection.escape(id)}'`)
          .join(", ")})`;
      }
      
    }
  
    let sql =
      `
              SELECT 
              tb1.*, 
              tb2.address_description, tb2.province_table_uuid, tb2.distrist_table_uuid, 
              tb2.sub_district_table_uuid,
              tb3.name_th AS provinces_name,
              tb4.name_th AS amphures_name,
              tb5.name_th AS tambons_name, tb5.zip_code,
              tb6.school_group_name,
              SUM(tb7.amount) AS total_amount,
              GROUP_CONCAT(tb7.asset_table_uuid) AS uuids
              FROM ${db["base"]}.tb_school AS tb1
              LEFT JOIN ${db["base"]}.tb_address AS tb2 ON tb1.address_table_uuid = tb2.address_table_uuid
              LEFT JOIN ${db["base"]}.tb_provinces AS tb3 ON tb2.province_table_uuid = tb3.id
              LEFT JOIN ${db["base"]}.tb_amphures AS tb4 ON tb2.distrist_table_uuid = tb4.id
              LEFT JOIN ${db["base"]}.tb_tambons AS tb5 ON tb2.sub_district_table_uuid = tb5.id
              LEFT JOIN ${db["base"]}.tb_school_group AS tb6 ON tb1.school_group_table_uuid = tb6.school_group_table_uuid
              LEFT JOIN ${db["base"]}.tb_asset AS tb7 ON tb1.school_table_uuid = tb7.school_table_uuid
              WHERE 1    ` +
              str_school_group +
              str_school_table +
              str_year_table +
              `
              ${mTools.getCondition(school_table_uuid)}
              ${mTools.getCheckCondition(check_school_table_uuid)}
                GROUP BY tb1.school_table_uuid
                ORDER BY tb6.school_group_name ;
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
