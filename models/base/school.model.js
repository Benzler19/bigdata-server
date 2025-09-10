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
Task.getSchoolBy = function getSchoolBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  return new Promise((resolve, reject) => {
    var str_school_group = ""
    var str_data = ""
    if (data.school_group_table_uuid) {
      str_school_group = `AND tb1.school_group_table_uuid = (${connection.escape(data.school_group_table_uuid)})`
    }
    if (data.data && data.data.length > 0) {
      str_data = `AND tb6.school_group_table_uuid IN (${data.data.map((id) => connection.escape(id)).join(", ")})`
    }
    if(data.school_group_table_uuid_all != "" && data.school_group_table_uuid_all != null){
        str_school_group += `AND tb1.school_group_table_uuid IN (${data.school_group_table_uuid_all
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
                tb6.school_group_name
                FROM ${db["base"]}.tb_school AS tb1
                LEFT JOIN ${db["base"]}.tb_address AS tb2 ON tb1.address_table_uuid = tb2.address_table_uuid
                LEFT JOIN ${db["base"]}.tb_provinces AS tb3 ON tb2.province_table_uuid = tb3.id
                LEFT JOIN ${db["base"]}.tb_amphures AS tb4 ON tb2.distrist_table_uuid = tb4.id
                LEFT JOIN ${db["base"]}.tb_tambons AS tb5 ON tb2.sub_district_table_uuid = tb5.id
                LEFT JOIN ${db["base"]}.tb_school_group AS tb6 ON tb1.school_group_table_uuid = tb6.school_group_table_uuid
                WHERE 1
                ` +
      str_school_group +
      str_data +
      `
                ${mTools.getCondition(school_table_uuid)}
                ${mTools.getCheckCondition(check_school_table_uuid)}
                order by tb6.school_group_name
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

Task.getOnlySchoolBy = function getOnlySchoolBy(data, connection) {
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  return new Promise((resolve, reject) => {
    let sql = `
    SELECT 
      tb1.school_table_uuid, tb1.school_no, tb1.school_name, tb1.school_group_table_uuid, tb1.website,
      tb6.school_group_name
    FROM ${db["base"]}.tb_school AS tb1
    LEFT JOIN ${db["base"]}.tb_school_group AS tb6 
      ON tb1.school_group_table_uuid = tb6.school_group_table_uuid
    WHERE 1 AND tb1.school_table_uuid NOT IN ('237d16f7-d371-4040-bdbf-98efbd6969e8', 'ecaca4ed-16f3-4985-93b6-8da669a53c7d')
    ORDER BY tb6.school_group_name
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

Task.getNumberSchoolBy = function getNumberSchoolBy(data, connection) {
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
  let check_year_term = schoolUUIDHelper.getCheckYearTermUUID() || "";
  let year_term = check_year_term ? check_year_term.toString().trim().replace(/'/g, "") : "";
  let [yearFilter, termFilter] = year_term ? year_term.split("/") : ["", ""];
  return new Promise((resolve, reject) => {
    let sql = `
      SELECT 
            COUNT(tb1.school_table_uuid) AS number_school
            FROM ${db["base"]}.tb_school AS tb1
            WHERE 1 ${mTools.getCheckConditionSchool(check_school_table_uuid)}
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

Task.getSchoolCheckBy = function getSchoolCheckBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  return new Promise((resolve, reject) => {
    var str_school_group = ""
    if (data.school_group_table_uuid) {
      str_school_group = `AND tb1.school_group_table_uuid = (${connection.escape(data.school_group_table_uuid)})`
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
                tb6.school_group_name
                FROM ${db["base"]}.tb_school AS tb1
                LEFT JOIN ${db["base"]}.tb_address AS tb2 ON tb1.address_table_uuid = tb2.address_table_uuid
                LEFT JOIN ${db["base"]}.tb_provinces AS tb3 ON tb2.province_table_uuid = tb3.id
                LEFT JOIN ${db["base"]}.tb_amphures AS tb4 ON tb2.distrist_table_uuid = tb4.id
                LEFT JOIN ${db["base"]}.tb_tambons AS tb5 ON tb2.sub_district_table_uuid = tb5.id
                LEFT JOIN ${db["base"]}.tb_school_group AS tb6 ON tb1.school_group_table_uuid = tb6.school_group_table_uuid
                WHERE 1
                ` +
      str_school_group +
      `
                ${mTools.getCondition(school_table_uuid)}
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

Task.getSchoolById = function getSchoolById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT 
                tb1.*, 
                tb2.address_description, tb2.province_table_uuid, tb2.distrist_table_uuid, 
                tb2.sub_district_table_uuid,
                tb3.name_th AS provinces_name,
                tb4.name_th AS amphures_name,
                tb5.name_th AS tambons_name, tb5.zip_code,
                tb6.school_group_name
                FROM ${db["base"]}.tb_school AS tb1
                LEFT JOIN ${db["base"]}.tb_address AS tb2 ON tb1.address_table_uuid = tb2.address_table_uuid
                LEFT JOIN ${db["base"]}.tb_provinces AS tb3 ON tb2.province_table_uuid = tb3.id
                LEFT JOIN ${db["base"]}.tb_amphures AS tb4 ON tb2.distrist_table_uuid = tb4.id
                LEFT JOIN ${db["base"]}.tb_tambons AS tb5 ON tb2.sub_district_table_uuid = tb5.id
                LEFT JOIN ${db["base"]}.tb_school_group AS tb6 ON tb1.school_group_table_uuid = tb6.school_group_table_uuid
                WHERE tb1.school_table_uuid = ${connection.escape(data.school_table_uuid)}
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

Task.getAddeersById = function getSchoolById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT ${db["base"]}.ta.zip_code ,${db["base"]}.ta.name_th as tname,${db["base"]}.am.name_th as aname,
        ${db["base"]}.pr.name_th as pname, ${db["base"]}.pr.id as idpr,${db["base"]}.am.id as idam,${db["base"]}.ta.id as idta FROM ${
      db["base"]
    }.tb_school as sc inner join ${db["base"]}.tb_tambons as ta on 
        (${db["base"]}.sc.address_table_uuid = ${db["base"]}.ta.id) inner join  ${db["base"]}.tb_amphures as am 
        on(${db["base"]}.ta.amphure_id =  ${db["base"]}.am.id)  inner join  ${db["base"]}.tb_provinces as pr 
        on( ${db["base"]}.am.province_id = ${db["base"]}.pr.id) where school_table_uuid = ${connection.escape(data.school_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertSchool = function insertSchool(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        INSERT INTO ${db["base"]}.tb_school 
        (
            school_table_uuid, school_name,area, address_table_uuid, school_group_table_uuid, phone_number, 
            fax_number ,email, website, director, facebook, 
            line_oa,latitude,longitude, is_active, create_date, create_by, school_code
        ) VALUES (
            ${connection.escape(data.school_table_uuid)}, 
            ${connection.escape(data.school_name)},
            ${connection.escape(data.area)},
            ${connection.escape(data.address_table_uuid)},
            ${connection.escape(data.school_group_table_uuid)},
            ${connection.escape(data.phone_number)},
            ${connection.escape(data.fax_number)},
            ${connection.escape(data.email)},
            ${connection.escape(data.website)},
            ${connection.escape(data.director)},
            ${connection.escape(data.facebook)},
            ${connection.escape(data.line_oa)},
            ${connection.escape(data.latitude)},
            ${connection.escape(data.longitude)},
            true, 
            now(),  
            ${connection.escape(data.create_by)},
            ${connection.escape(data.school_code)})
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

Task.updateSchoolById = function updateSchoolById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
            UPDATE ${db["base"]}.tb_school SET 
            school_name = ${connection.escape(data.school_name)}, 
            area = ${connection.escape(data.area)}, 
            address_table_uuid = ${connection.escape(data.address_table_uuid)}, 
            school_group_table_uuid = ${connection.escape(data.school_group_table_uuid)}, 
            phone_number = ${connection.escape(data.phone_number)}, 
            fax_number = ${connection.escape(data.fax_number)}, 
            email = ${connection.escape(data.email)}, 
            website = ${connection.escape(data.website)}, 
            director = ${connection.escape(data.director)}, 
            facebook = ${connection.escape(data.facebook)}, 
            line_oa = ${connection.escape(data.line_oa)}, 
            latitude = ${connection.escape(data.latitude)}, 
            longitude = ${connection.escape(data.longitude)}, 
            update_date = now(), 
            update_by = ${connection.escape(data.update_by)},
            school_code = ${connection.escape(data.school_code)}
            WHERE school_table_uuid = ${connection.escape(data.school_table_uuid)}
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

Task.deleteSchoolById = function deleteSchoolById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_school WHERE school_table_uuid = ${connection.escape(data.school_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.getSchoolWuthGroupById = function getSchoolWuthGroupById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT * FROM ${db["base"]}.tb_school AS tb WHERE tb.school_group_table_uuid = ${connection.escape(data.school_group_table_uuid)}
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
function getYearNow() {
  // Create a new Date object
  var currentDate = new Date()

  // Get the current year
  var currentYear = currentDate.getFullYear()

  // Return the current year
  return currentYear + 543
}
Task.getReportSchoolBy = function getReportSchoolBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  return new Promise((resolve, reject) => {
    let sql = `SELECT COUNT(*) as student_select,
    (SELECT COUNT(*) FROM ${db["base"]}.tb_student WHERE 1) as student_max,

    (SELECT COUNT(*) FROM ${db["base"]}.tb_building as tb1 WHERE 1
    ${mTools.getCondition(school_table_uuid)}
    ${mTools.getCheckCondition(check_school_table_uuid)}) as building_select,
    (SELECT COUNT(*) FROM ${db["base"]}.tb_building WHERE 1 ) as building_max,

    (SELECT COUNT(*) FROM ${db["base"]}.tb_classroom as tb1 WHERE 1
    ${mTools.getCondition(school_table_uuid)}
    ${mTools.getCheckCondition(check_school_table_uuid)}) as classroom_select,
    (SELECT COUNT(*) FROM ${db["base"]}.tb_classroom WHERE 1 ) as classroom_max,

    (SELECT COUNT(*) FROM ${db["base"]}.tb_staff as tb1 WHERE 1
    ${mTools.getCondition(school_table_uuid)}
    ${mTools.getCheckCondition(check_school_table_uuid)}) as staff_select,
    (SELECT COUNT(*) FROM ${db["base"]}.tb_staff WHERE 1 ) as staff_max,

    (SELECT SUM(school_budget_year) FROM ${db["base"]}.tb_school_budget as tb1 WHERE 1
    ${mTools.getCondition(school_table_uuid)}
    ${mTools.getCheckCondition(check_school_table_uuid)} 
    AND school_budget_year = ${connection.escape(getYearNow())}) as school_budget_select,
    (SELECT SUM(school_budget) FROM ${db["base"]}.tb_school_budget as tb1 WHERE 1
   ) as school_budget_max,

    (SELECT SUM(budget) FROM ${db["base"]}.tb_construction_info as tb1 WHERE 1
    ${mTools.getCondition(school_table_uuid)}
    ${mTools.getCheckCondition(check_school_table_uuid)} 
    AND fiscal_year = ${connection.escape(getYearNow())}) as construct_budget,

    (SELECT SUM(total_cost) FROM ${db["base"]}.tb_public_utilities as tb1 WHERE 1
    ${mTools.getCondition(school_table_uuid)}
    ${mTools.getCheckCondition(check_school_table_uuid)} 
    AND fiscal_year = ${connection.escape(getYearNow())}) as public_utilities_budget,

    (SELECT SUM(budget) FROM ${db["base"]}.tb_pur_plan as tb1 WHERE 1
    ${mTools.getCondition(school_table_uuid)}
    ${mTools.getCheckCondition(check_school_table_uuid)} 
    AND fiscal_year = ${connection.escape(getYearNow())}) as pur_plan_budget

    FROM ${db["base"]}.tb_student as tb1 WHERE 1 ${mTools.getCondition(school_table_uuid)}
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
Task.getReportSchoolById = function getReportSchoolById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT (SELECT COUNT(*)  FROM tb_student WHERE school_table_uuid = ${connection.escape(data.school_table_uuid)})  as student_select,
    (SELECT COUNT(*)  FROM ${db["base"]}.tb_classroom WHERE school_table_uuid = ${connection.escape(data.school_table_uuid)})  as classroom_select,
    (SELECT COUNT(*)  FROM ${db["base"]}.tb_staff WHERE school_table_uuid = ${connection.escape(data.school_table_uuid)})  as staff_select,
    (SELECT COUNT(*)  FROM ${db["base"]}.tb_building WHERE school_table_uuid = ${connection.escape(data.school_table_uuid)}) as building_select,
    (SELECT SUM(school_budget)  FROM ${db["base"]}.tb_school_budget WHERE school_table_uuid = ${connection.escape(data.school_table_uuid)}) as school_budget_select,
    (SELECT SUM(budget)  FROM ${db["base"]}.tb_construction_info WHERE school_table_uuid = ${connection.escape(data.school_table_uuid)}) as construct_budget,
    (SELECT SUM(total_cost)  FROM ${db["base"]}.tb_public_utilities WHERE school_table_uuid = ${connection.escape(data.school_table_uuid)}) as public_utilities_budget,
    (SELECT SUM(budget) FROM ${db["base"]}.tb_pur_plan as tb1 WHERE school_table_uuid = ${connection.escape(data.school_table_uuid)}) as pur_plan_budget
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
