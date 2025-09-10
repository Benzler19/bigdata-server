const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")

const Task = function (Task) {
  this.Task = Task.Task
  this.status = Task.status
  this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools")
const schoolUUIDHelper = require("../../shared/tools/schoolUUIDHelper")

Task.getStudentNrruBy = function getStudentNrruBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
    return new Promise((resolve, reject) => {
      var str_student_status = ""
      let condition = " "
      var str_uuids = ""
      let select = ""
      let group_year_class = ""
      if (data.school_table_uuid !== "" && data.school_table_uuid !== undefined && check_school_table_uuid === undefined) {
        condition += `AND tb1.school_table_uuid = ${connection.escape(data.school_table_uuid)}`
      }
      if (data.classroom_table_uuid && data.classroom_table_uuid !== undefined) {
        condition += `AND tb1.classroom_table_uuid = ${connection.escape(data.classroom_table_uuid)}`
      }
      if (data.year_class_table_uuid && data.year_class_table_uuid !== undefined) {
        condition += `AND tb1.year_class_table_uuid = ${connection.escape(data.year_class_table_uuid)}`
      }
      if (data.student_status) {
        str_student_status = `AND tb1.student_status = (${connection.escape(data.student_status)})`
      }
      if (data.uuids) {
        str_uuids = `AND tb1.student_table_uuid IN (${data.uuids.map((id) => connection.escape(id)).join(", ")})`
      }
      if(data.group_year_class_select){
        group_year_class = `AND tb1.year_class_table_uuid IN (${data.group_year_class_select.map((id) => connection.escape(id)).join(", ")})`
      }
      if (data.student_in !== "" && data.student_in !== undefined && check_school_table_uuid === undefined) {
        condition += `AND tb1.student_table_uuid IN (${connection.escape(data.student_in)})`
        select += ` COALESCE((SELECT group_concat( music, sport, communicate, art, etc)  
                    FROM tb_talent WHERE ${db["base"]}.tb_talent.talent_table_uuid COLLATE utf8mb4_general_ci = tb1.talent_table_uuid),NULL) as talent,
                    COALESCE((SELECT group_concat(vision_defectiveness, heard_defectiveness, intelligence_defectiveness, physical_defectiveness, learn_defectiveness, behavior_defectiveness, communicate_defectiveness, autism_defectiveness, duplicate_defectiveness)  
                      FROM tb_co_education 
                      WHERE ${db["base"]}.tb_co_education.co_education_table_uuid COLLATE utf8mb4_general_ci = tb1.co_education_table_uuid),NULL) as co_education,`
      }
      let sql = `
        SELECT 
              tb1.*,    
              tb2.province_table_uuid,
              tb2.distrist_table_uuid,
              tb2.sub_district_table_uuid,         ${select}
              COALESCE((SELECT school_name FROM tb_school WHERE ${db["base"]}.tb_school.school_table_uuid = tb1.school_table_uuid),NULL) as school_name,
              COALESCE((SELECT classroom_name FROM tb_classroom WHERE ${
                db["base"]
              }.tb_classroom.classroom_table_uuid = tb1.classroom_table_uuid),NULL) as classroom_name,
              COALESCE((SELECT year_class_name FROM tb_year_class WHERE ${
                db["base"]
              }.tb_year_class.year_class_table_uuid = tb1.year_class_table_uuid),NULL) as year_class_name,
              COALESCE((
                SELECT music FROM ${db["base"]}.tb_talent 
                WHERE tb_talent.talent_table_uuid = tb1.talent_table_uuid COLLATE utf8mb4_general_ci
                ), NULL) as music,
              COALESCE((
                SELECT sport FROM ${db["base"]}.tb_talent 
                WHERE tb_talent.talent_table_uuid = tb1.talent_table_uuid COLLATE utf8mb4_general_ci
                ), NULL) as sport,
                COALESCE((
                  SELECT communicate FROM ${db["base"]}.tb_talent 
                  WHERE tb_talent.talent_table_uuid = tb1.talent_table_uuid COLLATE utf8mb4_general_ci
                  ), NULL) as communicate,
                COALESCE((
                  SELECT art FROM ${db["base"]}.tb_talent 
                  WHERE tb_talent.talent_table_uuid = tb1.talent_table_uuid COLLATE utf8mb4_general_ci
                  ), NULL) as art,
                COALESCE((
                  SELECT etc FROM ${db["base"]}.tb_talent 
                  WHERE tb_talent.talent_table_uuid = tb1.talent_table_uuid COLLATE utf8mb4_general_ci
                  ), NULL) as etc
              FROM ${db["base"]}.tb_student AS tb1
              LEFT JOIN ${db["base"]}.tb_address AS tb2 ON tb2.address_table_uuid = tb1.address_table_uuid
              WHERE 1
              ${str_student_status}
              ${str_uuids}
              ${condition}
              ${group_year_class}
              ${mTools.getCondition(school_table_uuid)}
              ${mTools.getCheckCondition(check_school_table_uuid)}
              ORDER BY
              school_name ASC,
              year_class_name ASC,
              CAST(SUBSTRING_INDEX(classroom_name, '/', -1) AS SIGNED) ASC,
              tb1.student_code ASC
  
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

  Task.getStaffNrruBy = function getStaffNrruBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
    return new Promise((resolve, reject) => {
      var str_staff_status = ""
      var str_staff_contract = ""
      var str_uuids = ""
      let condition = ""
      let select = ''
      let join = ''
      if (data.staff_status) {
        str_staff_status = `AND tb1.staff_status IN (${connection.escape(data.staff_status)})`
      }
      if (data.staff_contract) {
        str_staff_contract = `AND tb1.staff_contract LIKE ('%${data.staff_contract}%')`
      }
      if (data.uuids) {
        str_uuids = `AND tb1.staff_table_uuid IN (${data.uuids.map((id) => connection.escape(id)).join(", ")})`
      }
      if(data.school_table_uuid !== '' && data.school_table_uuid !== undefined && check_school_table_uuid === undefined){
        condition += `AND tb1.school_table_uuid = ${connection.escape(data.school_table_uuid)}`
      }
      if(data.school_in !== '' && data.school_in !== undefined && check_school_table_uuid === undefined){
        condition += `AND tb1.staff_table_uuid IN (${connection.escape(data.school_in)})`
      }
      if(data.org_case === 1)
      {
        select += `tb2.base64,`
        join += `LEFT JOIN ${db['base']}.tb_attachment as tb2 ON tb2.ref_id = tb1.staff_table_uuid`
      }
      let sql =
        `
                      SELECT 
                      tb1.*, 
                      ${select}
                      COALESCE((SELECT title FROM ${db["base"]}.tb_title WHERE tb_title.title_table_uuid = tb1.title_table_uuid),null) as title_name,
                      COALESCE((SELECT position_name FROM ${db["base"]}.tb_position WHERE tb_position.position_table_uuid = tb1.position_first),null) as position_name,
                      COALESCE((SELECT school_name FROM ${db["base"]}.tb_school WHERE tb_school.school_table_uuid = tb1.school_table_uuid),null) as school_name,
                      COALESCE((SELECT educational_qualification FROM dev_bigdata_db.tb_education WHERE tb_education.education_table_uuid = tb1.education_table_uuid),null) as education_name
                      FROM ${db["base"]}.tb_staff AS tb1
                      ${join}
                      WHERE 1
                      ${condition}
                      ${str_staff_status}
                      ${str_staff_contract}
                      ${str_uuids}
                      ${str_uuids}
                      ${mTools.getCondition(school_table_uuid)}
                      ${mTools.getCheckCondition(check_school_table_uuid)}
                      ORDER BY tb1.first_name;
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

  Task.getUserNrruBy = function getUserNrruBy(data, connection) {
    return new Promise((resolve, reject) => {
      const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  
      let sql = `
            SELECT 
            tb1.*,
            tb2.role_name,
            IFNULL((SELECT school_name FROM ${db["base"]}.tb_school where tb_school.school_table_uuid = tb1.school_table_uuid),null) as school_name
            FROM ${db["base"]}.tb_user AS tb1
            LEFT JOIN ${db["base"]}.tb_role AS tb2 ON tb1.role_id = tb2.role_id
            WHERE 1 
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

module.exports = Task;

