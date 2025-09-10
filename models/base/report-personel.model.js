// models/base/school.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require("uuid");
const Task = function (task) {
  this.task = task.task;
  this.status = task.status;
  this.created_at = new Date();
};
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require("../../shared/tools/schoolUUIDHelper");

Task.getReportPersonelBy = function getReportPersonelBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
  return new Promise((resolve, reject) => {
    var str_data = "";
    var str_school_group = "";
    var str_school_table = "";
    var str_nationality_table = "";
    var str_education_table = "";
    var str_position_table = "";
    var str_employmentType_table = "";
    var str_learningGroup_table = "";
    var str_major = "";
    var str_retire = "";

    if (data.parcelObject) {
      if (
        data.parcelObject.school_group &&
        data.parcelObject.school_group.length > 0
      ) {
        str_school_group = `AND tb1.school_group_table_uuid IN (${data.parcelObject.school_group
          .map((id) => connection.escape(id))
          .join(", ")})`;
      }

      if (
        data.parcelObject.school_table &&
        data.parcelObject.school_table.length > 0
      ) {
        str_school_table = `AND tb1.school_table_uuid IN (${data.parcelObject.school_table
          .map((id) => connection.escape(id))
          .join(", ")})`;
      }
      if (
        data.parcelObject.nationality &&
        data.parcelObject.nationality.length > 0
      ) {
        str_nationality_table = `AND tb7.nationality IN (${data.parcelObject.nationality
          .map((id) => connection.escape(id))
          .join(", ")})`;
      }
      if (
        data.parcelObject.education &&
        data.parcelObject.education.length > 0
      ) {
        str_education_table = `AND tb7.education_table_uuid IN (${data.parcelObject.education
          .map((id) => connection.escape(id))
          .join(", ")})`;
      }
      if (data.parcelObject.position && data.parcelObject.position.length > 0) {
        str_position_table = `AND tb7.position_table_uuid IN (${data.parcelObject.position
          .map((id) => connection.escape(id))
          .join(", ")})`;
      }
      if (
        data.parcelObject.employmentType &&
        data.parcelObject.employmentType.length > 0
      ) {
        str_employmentType_table = `AND tb7.ingredient IN (${data.parcelObject.employmentType
          .map((id) => connection.escape(id))
          .join(", ")})`;
      }

      if (
        data.parcelObject.learningGroup &&
        data.parcelObject.learningGroup.length > 0
      ) {
        str_learningGroup_table = `AND tb7.learning_sub_group_table_uuid IN (${data.parcelObject.learningGroup
          .map((id) => connection.escape(id))
          .join(", ")})`;
      }

      if (data.parcelObject.major && data.parcelObject.major.length > 0) {
        str_major = `AND tb7.major IN (${data.parcelObject.major
          .map((id) => connection.escape(id))
          .join(", ")})`;
      }
      if (data.parcelObject.retire) {
        str_retire = `AND YEAR(tb7.birthday) = ${data.parcelObject.retire} - 60 `;
      }
    }
    if (data.data && data.data.length > 0) {
      str_data = `AND tb1.school_group_table_uuid IN (${data.data
        .map((id) => connection.escape(id))
        .join(", ")})`;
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
              COUNT( tb7.school_table_uuid) AS total_staff,
              GROUP_CONCAT(tb7.staff_table_uuid) AS uuids
              FROM ${db["base"]}.tb_school AS tb1
              LEFT JOIN ${db["base"]}.tb_address AS tb2 ON tb1.address_table_uuid = tb2.address_table_uuid
              LEFT JOIN ${db["base"]}.tb_provinces AS tb3 ON tb2.province_table_uuid = tb3.id
              LEFT JOIN ${db["base"]}.tb_amphures AS tb4 ON tb2.distrist_table_uuid = tb4.id
              LEFT JOIN ${db["base"]}.tb_tambons AS tb5 ON tb2.sub_district_table_uuid = tb5.id
              LEFT JOIN ${db["base"]}.tb_school_group AS tb6 ON tb1.school_group_table_uuid = tb6.school_group_table_uuid
              LEFT JOIN ${db["base"]}.tb_staff AS tb7 ON tb1.school_table_uuid = tb7.school_table_uuid
              WHERE 1    ` +
      str_school_group +
      str_school_table +
      str_nationality_table +
      str_education_table +
      str_position_table +
      str_employmentType_table +
      str_learningGroup_table +
      str_data +
      str_major +
      str_retire +
      `
              ${mTools.getCondition(school_table_uuid)}
              ${mTools.getCheckCondition(check_school_table_uuid)}
                GROUP BY tb1.school_table_uuid
                ORDER BY tb6.school_group_name ;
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

Task.getReportPersonelAmountPersonelBy =
  function getReportPersonelAmountPersonelBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
      var str_data = "";
      var str_school_group = "";
      var str_school = "";
      var str_school_table = "";
      var str_nationality_table = "";
      var str_education_table = "";
      var str_position_table = "";
      var str_employmentType_table = "";
      var str_learningGroup_table = "";
      var str_major = "";
      var str_retire = "";

      if (data.parcelObject) {
        if (
          data.parcelObject.school_table &&
          data.parcelObject.school_table.length > 0
        ) {
          str_school_table = `AND tb1.school_table_uuid IN (${data.parcelObject.school_table
            .map((id) => connection.escape(id))
            .join(", ")})`;
        }
      }
      if (data.data && data.data.length > 0) {
        str_data = `AND tb1.school_group_table_uuid IN (${data.data
          .map((id) => connection.escape(id))
          .join(", ")})`;
      }
      if(data.school_group_table_uuid_all != "" && data.school_group_table_uuid_all != null){
          str_school_group += `AND tb3.school_group_table_uuid IN (${data.school_group_table_uuid_all
              .map((id) => connection.escape(id))
              .join(", ")})`
      }
      if(data.school_table_uuid_all != "" && data.school_table_uuid_all != null){
          str_school += `AND tb1.school_table_uuid IN (${data.school_table_uuid_all
              .map((id) => connection.escape(id))
              .join(", ")})`
      }

      // GROUP_CONCAT(tb3.staff_table_uuid) AS uuids
      let sql = `
      SELECT
      SUM(CASE WHEN tb1.staff_table_uuid IS NOT NULL THEN 1 ELSE 0 END) AS total_staff,
      GROUP_CONCAT(CASE WHEN tb1.staff_table_uuid IS NOT NULL THEN tb1.staff_table_uuid ELSE NULL END) AS uuids
      FROM  ${db["base"]}.tb_staff AS tb1 
      LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid = tb2.school_table_uuid
      LEFT JOIN ${db["base"]}.tb_school_group AS tb3 ON tb2.school_group_table_uuid = tb3.school_group_table_uuid
      WHERE 1
      ${str_school_table}
      ${str_data}
      ${str_school_group}
      ${str_school}
      ${mTools.getCondition(school_table_uuid)}
      ${mTools.getCheckCondition(check_school_table_uuid)}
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

Task.getReportPersonelAmountRetireBy = function getReportPersonelAmountRetireBy(
  data,
  connection
) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
  return new Promise((resolve, reject) => {
    const thaiYear = new Date().getFullYear() + 543;
    var str_retire = `AND YEAR(tb3.birthday) = ${thaiYear} - 60 `;
    var str_school_group = "";
    var str_school = "";

    if (data.parcelObject) {
      if (data.retire && data.retire.length > 0 && data.retire != undefined) {
        str_retire = `AND YEAR(tb3.birthday) = ${data.retire} - 60 `;
      }
    }

    if(data.school_group_table_uuid_all != "" && data.school_group_table_uuid_all != null){
        str_school_group += `AND tb1.school_group_table_uuid IN (${data.school_group_table_uuid_all
            .map((id) => connection.escape(id))
            .join(", ")})`
    }
    if(data.school_table_uuid_all != "" && data.school_table_uuid_all != null){
        str_school += `AND tb1.school_table_uuid IN (${data.school_table_uuid_all
            .map((id) => connection.escape(id))
            .join(", ")})`
    }

    let sql = `
      SELECT 
      COUNT(tb3.school_table_uuid) AS total_staff,
      GROUP_CONCAT(tb3.staff_table_uuid) AS uuids
      FROM ${db["base"]}.tb_school AS tb1
      LEFT JOIN ${db["base"]}.tb_school_group AS tb2 ON tb1.school_group_table_uuid = tb2.school_group_table_uuid
      LEFT JOIN ${db["base"]}.tb_staff AS tb3 ON tb1.school_table_uuid = tb3.school_table_uuid
      WHERE 1
          ${str_retire}
          ${str_school_group}
          ${str_school}
          ${mTools.getCondition(school_table_uuid)}
          ${mTools.getCheckCondition(check_school_table_uuid)}
      ORDER BY tb2.school_group_name;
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

Task.getReportPersonelAmountMoveBy = function getReportPersonelAmountMoveBy(
  data,
  connection
) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
  var str_school_group = "";
  var str_school = "";
  if(data.school_group_table_uuid_all != "" && data.school_group_table_uuid_all != null){
      str_school_group += `AND tb1.school_group_table_uuid IN (${data.school_group_table_uuid_all
          .map((id) => connection.escape(id))
          .join(", ")})`
  }
  if(data.school_table_uuid_all != "" && data.school_table_uuid_all != null){
      str_school += `AND tb1.school_table_uuid IN (${data.school_table_uuid_all
          .map((id) => connection.escape(id))
          .join(", ")})`
  }
  return new Promise((resolve, reject) => {
    let sql = `
      SELECT 
      COUNT(tb3.staff_status) AS total_staff,
      GROUP_CONCAT(tb3.staff_table_uuid) AS uuids
      FROM ${db["base"]}.tb_school AS tb1
      LEFT JOIN ${db["base"]}.tb_school_group AS tb2 ON tb1.school_group_table_uuid = tb2.school_group_table_uuid
      LEFT JOIN ${db["base"]}.tb_staff AS tb3 ON tb1.school_table_uuid = tb3.school_table_uuid
      WHERE 1 AND (tb3.staff_status = 4 || tb3.staff_status = 3)
          ${str_school_group}
          ${str_school}
          ${mTools.getCondition(school_table_uuid)}
          ${mTools.getCheckCondition(check_school_table_uuid)}
      ORDER BY tb2.school_group_name;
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

Task.getReportPersonelAmountGroupSubjectBy =
  function getReportPersonelAmountGroupSubjectBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    var str_school_group = "";
    var str_school = "";
    if(data.school_group_table_uuid_all != "" && data.school_group_table_uuid_all != null){
        str_school_group += `AND tb1.school_group_table_uuid IN (${data.school_group_table_uuid_all
            .map((id) => connection.escape(id))
            .join(", ")})`
    }
    if(data.school_table_uuid_all != "" && data.school_table_uuid_all != null){
        str_school += `AND tb1.school_table_uuid IN (${data.school_table_uuid_all
            .map((id) => connection.escape(id))
            .join(", ")})`
    }
    return new Promise((resolve, reject) => {
      let sql = `
      SELECT
      tb4.learning_sub_group_name,
      COUNT(tb4.learning_sub_group_table_uuid) AS count_learning_sub_group,
      GROUP_CONCAT(tb3.staff_table_uuid) AS uuids
      FROM ${db["base"]}.tb_school AS tb1
      LEFT JOIN ${db["base"]}.tb_school_group AS tb2 ON tb1.school_group_table_uuid = tb2.school_group_table_uuid
      LEFT JOIN ${db["base"]}.tb_staff AS tb3 ON tb1.school_table_uuid = tb3.school_table_uuid
      LEFT JOIN ${db["base"]}.tb_learning_sub_group AS tb4 ON tb3.learning_sub_group_table_uuid = tb4.learning_sub_group_table_uuid
      WHERE 1
      ${str_school_group}
      ${str_school}
      ${mTools.getCondition(school_table_uuid)}
      ${mTools.getCheckCondition(check_school_table_uuid)}
      GROUP BY tb4.learning_sub_group_name
      HAVING tb4.learning_sub_group_name IS NOT NULL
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

Task.getReportPersonelAmountPositionBy =
  function getReportPersonelAmountPositionBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    var str_school_group = "";
    var str_school = "";
    if(data.school_group_table_uuid_all != "" && data.school_group_table_uuid_all != null){
        str_school_group += `AND tb1.school_group_table_uuid IN (${data.school_group_table_uuid_all
            .map((id) => connection.escape(id))
            .join(", ")})`
    }
    if(data.school_table_uuid_all != "" && data.school_table_uuid_all != null){
        str_school += `AND tb1.school_table_uuid IN (${data.school_table_uuid_all
            .map((id) => connection.escape(id))
            .join(", ")})`
    }
    return new Promise((resolve, reject) => {
      let sql = `
      SELECT
      tb4.position_name,
      COUNT(tb3.position_first) AS count_position,
      GROUP_CONCAT(tb3.staff_table_uuid) AS uuids
      FROM ${db["base"]}.tb_school AS tb1
      LEFT JOIN ${db["base"]}.tb_school_group AS tb2 ON tb1.school_group_table_uuid = tb2.school_group_table_uuid
      LEFT JOIN ${db["base"]}.tb_staff AS tb3 ON tb1.school_table_uuid = tb3.school_table_uuid
      LEFT JOIN ${db["base"]}.tb_position AS tb4 ON tb3.position_first = tb4.position_table_uuid
      WHERE 1
      ${str_school_group}
      ${str_school}
      ${mTools.getCondition(school_table_uuid)}
      ${mTools.getCheckCondition(check_school_table_uuid)}
      GROUP BY tb4.position_name
      HAVING tb4.position_name IS NOT NULL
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
