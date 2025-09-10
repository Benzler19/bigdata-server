// models/base/position.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require("uuid");

const Task = function (task) {
  this.task = task.task;
  this.status = task.status;
  this.created_at = new Date();
};

const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require("../../shared/tools/schoolUUIDHelper");

Task.getReportPublicUtilitiesBy = function getReportPublicUtilitiesBy(
  data,
  connection
) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
  return new Promise((resolve, reject) => {
    let str_check_report = "";
    let str_checkYearData = "";
    let str_year_now = "";
    if (data.yearNow && data.yearNow != '' && data != undefined && data != "undefined") {
      str_year_now = `AND tb1.fiscal_year = (
        ${data.yearNow}
        )`;
    }
    if (data.school_table && data.school_table != '' && data != undefined && data != "undefined") {
      str_check_report = `AND tb1.school_table_uuid IN (
        ${data.school_table.map((id)=> connection.escape(id))
          .join(", ")}
        )`;
    }
    if (data.checkYearData && data.checkYearData != '' && data != undefined && data != "undefined") {
      str_checkYearData = `AND tb1.fiscal_year IN (
        ${data.checkYearData.map((id)=> connection.escape(id))
          .join(", ")}
        )`;
    }
    let sql =
      `
        SELECT
        tb1.school_table_uuid,
        SUM(CASE WHEN tb1.public_util_type = 1 THEN tb1.total_cost ELSE 0 END) AS Lamp_1,
        SUM(CASE WHEN tb1.public_util_type = 2 THEN tb1.total_cost ELSE 0 END) AS Lamp_2,
        SUM(CASE WHEN tb1.public_util_type = 3 THEN tb1.total_cost ELSE 0 END) AS Lamp_3,
        SUM(CASE WHEN tb1.public_util_type = 4 THEN tb1.total_cost ELSE 0 END) AS Lamp_4,
        SUM(tb1.total_cost) AS sum_total,
        GROUP_CONCAT(CASE WHEN tb1.public_util_type = 1 THEN tb1.public_utilities_table_uuid ELSE NULL END) AS water_uuids,
        GROUP_CONCAT(CASE WHEN tb1.public_util_type = 2 THEN tb1.public_utilities_table_uuid ELSE NULL END) AS electricity_uuids,
        GROUP_CONCAT(CASE WHEN tb1.public_util_type = 3 THEN tb1.public_utilities_table_uuid ELSE NULL END) AS oil_uuids,
        GROUP_CONCAT(CASE WHEN tb1.public_util_type = 4 THEN tb1.public_utilities_table_uuid ELSE NULL END) AS other_uuids,
        GROUP_CONCAT(tb1.public_utilities_table_uuid ) AS sum_uuids,
        tb2.school_name,
        tb3.school_group_name
        FROM ${db["base"]}.tb_public_utilities AS tb1
        LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid COLLATE utf8mb4_general_ci = tb2.school_table_uuid
        LEFT JOIN ${db["base"]}.tb_school_group AS tb3 ON tb3.school_group_table_uuid = tb2.school_group_table_uuid
        WHERE 1
        ` + str_year_now + `
        ` + str_check_report + `
        ` + str_checkYearData + `
        ${mTools.getCondition(school_table_uuid)}
        ${mTools.getCheckCondition(check_school_table_uuid)}
        GROUP BY tb1.school_table_uuid, tb2.school_name, tb3.school_group_name
        ORDER BY tb3.school_group_name;
        `;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.getReportPublicUtilitiesTotalBy = function getReportPublicUtilitiesTotalBy(
  data,
  connection
) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
  return new Promise((resolve, reject) => {
    let str_check_report = "";
    if (data.school_table) {
      str_check_report = `AND tb1.school_table_uuid IN (${data.school_table})`;
    }
    let sql =
      `
        SELECT
        tb1.school_table_uuid,
        MAX(CASE WHEN tb1.public_util_type = 1 THEN tb1.total_cost ELSE 0 END) AS Lamp_1,
        MAX(CASE WHEN tb1.public_util_type = 2 THEN tb1.total_cost ELSE 0 END) AS Lamp_2,
        MAX(CASE WHEN tb1.public_util_type = 3 THEN tb1.total_cost ELSE 0 END) AS Lamp_3,
        MAX(CASE WHEN tb1.public_util_type = 4 THEN tb1.total_cost ELSE 0 END) AS Lamp_4
        FROM ${db["base"]}.tb_public_utilities AS tb1
        LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid COLLATE utf8mb4_general_ci = tb2.school_table_uuid
        LEFT JOIN ${db["base"]}.tb_school_group AS tb3 ON tb3.school_group_table_uuid = tb2.school_group_table_uuid
        WHERE 1  
        GROUP BY tb1.school_table_uuid
            ` +
      str_check_report +
      `
        `;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};


Task.getReportPublicUtilitiesAllSchoolBy = function getReportPublicUtilitiesAllSchoolBy(
  data,
  connection
) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
  return new Promise((resolve, reject) => {
    let str_check_report = "";
    let str_checkYearData = "";
    let str_year_now = "";
    if (data.yearNow && data.yearNow != '' && data != undefined && data != "undefined") {
      str_year_now = `AND tb1.fiscal_year = (
        ${data.yearNow}
        )`;
    }
    if (data.school_table && data.school_table != '' && data != undefined && data != "undefined") {
      str_check_report = `AND tb1.school_table_uuid IN (
        ${data.school_table.map((id)=> connection.escape(id))
          .join(", ")}
        )`;
    }
    if (data.checkYearData && data.checkYearData != '' && data != undefined && data != "undefined") {
      str_checkYearData = `AND tb1.fiscal_year IN (
        ${data.checkYearData.map((id)=> connection.escape(id))
          .join(", ")}
        )`;
    }
    let sql =
      `
      SELECT
      tb1.school_table_uuid,
      SUM(CASE WHEN tb1.public_util_type = 1 THEN tb1.total_cost ELSE 0 END) AS water_bill,
      SUM(CASE WHEN tb1.public_util_type = 2 THEN tb1.total_cost ELSE 0 END) AS electricity_bill,
      SUM(CASE WHEN tb1.public_util_type = 3 THEN tb1.total_cost ELSE 0 END) AS gasoline_bill,
      SUM(CASE WHEN tb1.public_util_type = 4 THEN tb1.total_cost ELSE 0 END) AS other,
      SUM(tb1.total_cost) AS sum_total,
      GROUP_CONCAT(CASE WHEN tb1.public_util_type = 1 THEN tb1.public_utilities_table_uuid ELSE NULL END) AS water_uuids,
      GROUP_CONCAT(CASE WHEN tb1.public_util_type = 2 THEN tb1.public_utilities_table_uuid ELSE NULL END) AS electricity_uuids,
      GROUP_CONCAT(CASE WHEN tb1.public_util_type = 3 THEN tb1.public_utilities_table_uuid ELSE NULL END) AS oil_uuids,
      GROUP_CONCAT(CASE WHEN tb1.public_util_type = 4 THEN tb1.public_utilities_table_uuid ELSE NULL END) AS other_uuids,
      GROUP_CONCAT(tb1.public_utilities_table_uuid ) AS sum_uuids,
      tb2.school_name,
      tb3.school_group_name
      FROM ${db["base"]}.tb_public_utilities AS tb1
      LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid COLLATE utf8mb4_general_ci = tb2.school_table_uuid
      LEFT JOIN ${db["base"]}.tb_school_group AS tb3 ON tb3.school_group_table_uuid = tb2.school_group_table_uuid
      WHERE 1
        ` + str_year_now + `
        ` + str_check_report + `
        ` + str_checkYearData + `
        GROUP BY tb1.school_table_uuid, tb2.school_name, tb3.school_group_name
        ORDER BY tb3.school_group_name;
        `;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

module.exports = Task;
