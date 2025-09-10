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

Task.getReportConstructionInfoBy = function getReportConstructionInfoBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
  return new Promise((resolve, reject) => {
    var str_data = ""
    var str_school_group = ""
    var str_school_table = ""
    var str_year_table = ""
    var str_budget = ""

    if (data.parcelObject) {
      if (
        data.parcelObject.school_group &&
        data.parcelObject.school_group.length > 0
      ) {
        str_school_group = `AND tb1.school_group_table_uuid IN (${data.parcelObject.school_group
          .map((id) => connection.escape(id))
          .join(", ")})`
      }

      if (
        data.parcelObject.school_table &&
        data.parcelObject.school_table.length > 0
      ) {
        str_school_table = `AND tb1.school_table_uuid IN (${data.parcelObject.school_table
          .map((id) => connection.escape(id))
          .join(", ")})`
      }
      if (
        data.parcelObject.purchase_year &&
        data.parcelObject.purchase_year.length > 0
      ) {
        str_year_table = `AND YEAR(tb7.contract_date) IN (${data.parcelObject.purchase_year
          .map((id) => connection.escape(id))
          .join(", ")})`
      }
      if (data.parcelObject.budget) {
        if (data.parcelObject.budget === "<500,000") {
        
          str_budget = `AND tb7.budget <= 500000`
        } else if (data.parcelObject.budget === "500,001-1,000,000") {
         
          str_budget = `AND tb7.budget >= 500001 AND tb7.budget <= 1000000`
        } else if (data.parcelObject.budget === "1,000,001-5,000,000") {
         
          str_budget = `AND tb7.budget >= 1000001 AND tb7.budget <= 5000000`
        } else if (data.parcelObject.budget === "5,000,001-10,000,000") {
         
          str_budget = `AND tb7.budget >= 5000001 AND tb7.budget <= 10000000`
        } else if (data.parcelObject.budget === "10,000,001-15,000,000") {
        
          str_budget = `AND tb7.budget >= 10000001 AND tb7.budget <= 15000000`
        } else if (data.parcelObject.budget === ">15,000,000") {
       
          str_budget = `AND tb7.budget > 15000000`
        }
      }
    }
    if (data.data && data.data.length > 0) {
      str_data = `AND tb1.school_group_table_uuid IN (${data.data
        .map((id) => connection.escape(id))
        .join(", ")})`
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
                SUM(tb7.budget) AS total_budget,
                GROUP_CONCAT(tb7.construction_info_table_uuid) AS uuids
                FROM ${db["base"]}.tb_school AS tb1
                LEFT JOIN ${db["base"]}.tb_address AS tb2 ON tb1.address_table_uuid = tb2.address_table_uuid
                LEFT JOIN ${db["base"]}.tb_provinces AS tb3 ON tb2.province_table_uuid = tb3.id
                LEFT JOIN ${db["base"]}.tb_amphures AS tb4 ON tb2.distrist_table_uuid = tb4.id
                LEFT JOIN ${db["base"]}.tb_tambons AS tb5 ON tb2.sub_district_table_uuid = tb5.id
                LEFT JOIN ${db["base"]}.tb_school_group AS tb6 ON tb1.school_group_table_uuid = tb6.school_group_table_uuid
                LEFT JOIN ${db["base"]}.tb_construction_info AS tb7 ON tb1.school_table_uuid = tb7.school_table_uuid
                WHERE 1    ` +
                str_school_group +
                str_school_table +
                str_year_table +
                str_data +
                str_budget +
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

Task.getReportConstructionInfoYear = function getReportConstructionInfoYear(data, connection) {
  return new Promise((resolve, reject) => {
    var str_year_group = ""
    if (data.data && data.data.length > 0) {
      str_year_group = `AND tb1.school_table_uuid IN (${data.data
        .map((id) => connection.escape(id))
        .join(", ")})`
    }
    let sql =
      `
                SELECT 
                DISTINCT 
                YEAR(tb7.contract_date) AS purchase_year, YEAR(tb7.contract_date) + 543 AS purchase_year_th
                FROM ${db["base"]}.tb_school AS tb1
                LEFT JOIN ${db["base"]}.tb_address AS tb2 ON tb1.address_table_uuid = tb2.address_table_uuid
                LEFT JOIN ${db["base"]}.tb_provinces AS tb3 ON tb2.province_table_uuid = tb3.id
                LEFT JOIN ${db["base"]}.tb_amphures AS tb4 ON tb2.distrist_table_uuid = tb4.id
                LEFT JOIN ${db["base"]}.tb_tambons AS tb5 ON tb2.sub_district_table_uuid = tb5.id
                LEFT JOIN ${db["base"]}.tb_school_group AS tb6 ON tb1.school_group_table_uuid = tb6.school_group_table_uuid
                INNER JOIN ${db["base"]}.tb_construction_info AS tb7 ON tb1.school_table_uuid = tb7.school_table_uuid
                WHERE  1 
                ` +
      str_year_group +
      `
              ORDER BY purchase_year ASC;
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
