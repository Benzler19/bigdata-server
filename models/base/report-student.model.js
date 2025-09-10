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

Task.getReportStudentlBy = function getReportStudentlBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  return new Promise((resolve, reject) => {
    var str_data = ""
    var str_school_group = ""
    var str_school_table = ""
    var str_defectiveness_conditions = ""
    var str_nationality_table = ""
    var str_scholarship = ""
    var str_studentLeaving = ""
    var str_budget_conditions =""
    var str_condition = ""
    if (data.parcelObject) {
      if (
        data.parcelObject.school_group &&
        data.parcelObject.school_group.length > 0
      ) {
        str_school_group = `AND tb1.school_group_table_uuid IN (${data.parcelObject.school_group
          .map((id) => connection.escape(id))
          .join(", ")})`
          str_condition += `AND tb1.school_group_table_uuid IN (${data.parcelObject.school_group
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
          str_condition += `AND tb1.school_table_uuid IN (${data.parcelObject.school_table
            .map((id) => connection.escape(id))
            .join(", ")})`
      }
      if (
        data.parcelObject.nationality &&
        data.parcelObject.nationality.length > 0
      ) {

              str_nationality_table = `AND (${data.parcelObject.nationality
                .map((id) => `tb7.nationality LIKE ${connection.escape(`%${id}%`)}`)
                .join(" OR ")})`;
              str_condition += `AND (${data.parcelObject.nationality
                .map((id) => `tb7.nationality LIKE ${connection.escape(`%${id}%`)}`)
                .join(" OR ")})`;
      }
      if (
        data.parcelObject.disability &&
        data.parcelObject.disability.length > 0
      ) {
        if (data.parcelObject.disability.includes("1")) {
          str_defectiveness_conditions += ` OR tb8.vision_defectiveness = 1`
        }
        if (data.parcelObject.disability.includes("2")) {
          str_defectiveness_conditions += ` OR tb8.heard_defectiveness = 1`
        }
        if (data.parcelObject.disability.includes("3")) {
          str_defectiveness_conditions += ` OR tb8.intelligence_defectiveness = 1`
        }
        if (data.parcelObject.disability.includes("4")) {
          str_defectiveness_conditions += ` OR tb8.physical_defectiveness = 1`
        }
        if (data.parcelObject.disability.includes("5")) {
          str_defectiveness_conditions += ` OR tb8.learn_defectiveness = 1`
        }
        if (data.parcelObject.disability.includes("6")) {
          str_defectiveness_conditions += ` OR tb8.behavior_defectiveness = 1`
        }
        if (data.parcelObject.disability.includes("7")) {
          str_defectiveness_conditions += ` OR tb8.communicate_defectiveness = 1`
        }
        if (data.parcelObject.disability.includes("8")) {
          str_defectiveness_conditions += ` OR tb8.autism_defectiveness = 1`
        }
        if (data.parcelObject.disability.includes("9")) {
          str_defectiveness_conditions += ` OR tb8.duplicate_defectiveness = 1`
        }

        // Remove the first " OR " from the concatenated string
        if (str_defectiveness_conditions.length > 0) {
          str_defectiveness_conditions =
            " AND (" + str_defectiveness_conditions.substr(4) + ")"
            str_condition +=  " AND (" + str_defectiveness_conditions.substr(4) + ")"
        }
      }

      if (
        data.parcelObject.budget &&
        data.parcelObject.budget.length > 0
      ) {
        if (data.parcelObject.budget.includes("<40000")) {
          str_budget_conditions = "AND tb9.income < 40000"
          str_condition += "AND tb9.income < 40000"
        }
        else if (data.parcelObject.budget.includes("100,001-200,000")) {
          str_budget_conditions = "AND tb9.income >= '100001' AND tb9.income <= '200000'"
          str_condition += "AND tb9.income >= '100001' AND tb9.income <= '200000'"
        }
        else if (data.parcelObject.budget.includes("200,001-300,000")) {
          str_budget_conditions = "AND tb9.income >= '200001' AND tb9.income <= '300000'"
          str_condition += "AND tb9.income >= '200001' AND tb9.income <= '300000'"
        }
        else if (data.parcelObject.budget.includes("400,001-500,000")) {
          str_budget_conditions = "AND tb9.income >= '400001' AND tb9.income <= '500000'"
          str_condition += "AND tb9.income >= '400001' AND tb9.income <= '500000'"
        }
        else if (data.parcelObject.budget.includes("500,001-600,000")) {
          str_budget_conditions = "AND tb9.income >= '500001' AND tb9.income <= '600000'"
          str_condition += "AND tb9.income >= '500001' AND tb9.income <= '600000'"
        }
        else if (data.parcelObject.budget.includes(">600,001")) {
          str_budget_conditions = "AND tb9.income >= '600001'"
          str_condition += "AND tb9.income >= '600001'"
        }
      }
      if (
        data.parcelObject.scholarship &&
        data.parcelObject.scholarship.length > 0
      ) {
        str_scholarship = `AND tb7.scholarship IN (${data.parcelObject.scholarship
          .map((id) => connection.escape(id))
          .join(", ")})`

          str_condition += `AND tb7.scholarship IN (${data.parcelObject.scholarship
            .map((id) => connection.escape(id))
            .join(", ")})`
      }
      if (
        data.parcelObject.studentLeaving &&
        data.parcelObject.studentLeaving.length > 0
      ) {
        str_studentLeaving = `AND tb7.student_status IN (${data.parcelObject.studentLeaving
          .map((id) => connection.escape(id))
          .join(", ")})`

          str_condition += `AND tb7.student_status IN (${data.parcelObject.studentLeaving
            .map((id) => connection.escape(id))
            .join(", ")})`
      }
    }
    if (data.data && data.data.length > 0) {
      str_data = `AND tb1.school_group_table_uuid IN (${data.data
        .map((id) => connection.escape(id))
        .join(", ")})`

        str_condition += `AND tb1.school_group_table_uuid IN (${data.data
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
              COUNT( tb7.school_table_uuid) AS total_student,
              GROUP_CONCAT(tb7.student_table_uuid) AS uuids
              FROM ${db["base"]}.tb_school AS tb1
              LEFT JOIN ${db["base"]}.tb_address AS tb2 ON tb1.address_table_uuid = tb2.address_table_uuid
              LEFT JOIN ${db["base"]}.tb_provinces AS tb3 ON tb2.province_table_uuid = tb3.id
              LEFT JOIN ${db["base"]}.tb_amphures AS tb4 ON tb2.distrist_table_uuid = tb4.id
              LEFT JOIN ${db["base"]}.tb_tambons AS tb5 ON tb2.sub_district_table_uuid = tb5.id
              LEFT JOIN ${db["base"]}.tb_school_group AS tb6 ON tb1.school_group_table_uuid = tb6.school_group_table_uuid
              LEFT JOIN ${db["base"]}.tb_student AS tb7 ON tb1.school_table_uuid = tb7.school_table_uuid
              LEFT JOIN ${db["base"]}.tb_co_education as tb8 ON (tb7.co_education_table_uuid COLLATE utf8mb4_0900_ai_ci = tb8.co_education_table_uuid COLLATE utf8mb4_0900_ai_ci)
              LEFT JOIN ${db["base"]}.tb_parent as tb9 ON (tb7.parent_table_uuid = tb9.parent_table_uuid)
              WHERE 1    ` +
      str_school_group +
      str_school_table +
      str_data +
      str_defectiveness_conditions +
      str_nationality_table +
      str_budget_conditions +
      str_scholarship +
      str_studentLeaving +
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
        resolve({ data: res, require: true,str_condition })
      }
    })
  })
}

Task.getReportStudentAmountBy = function getReportStudentAmountBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  let str_all = ""
  if(data.school_group_table_uuid != "" && data.school_group_table_uuid != null){
    str_all += `AND tb1.school_group_table_uuid = ${connection.escape(data.school_group_table_uuid)}`
  }
  if(data.school_table_uuid != "" && data.school_table_uuid != null){
    str_all += `AND tb1.school_table_uuid = ${connection.escape(data.school_table_uuid)}`
  }
  if(data.year_class_table_uuid != "" && data.year_class_table_uuid != null){
    str_all += `AND tb3.year_class_table_uuid = ${connection.escape(data.year_class_table_uuid)}`
  }
  if(data.classroom_table_uuid != "" && data.classroom_table_uuid != null){
    str_all += `AND tb3.classroom_table_uuid = ${connection.escape(data.classroom_table_uuid)}`
  }
  if(data.group_year_class_select != "" && data.group_year_class_select != null){
    str_all += `AND tb3.year_class_table_uuid IN (${data.group_year_class_select
      .map((id) => connection.escape(id))
      .join(", ")})`
  }
  return new Promise((resolve, reject) => {
    // GROUP_CONCAT(CASE WHEN tb3.student_status = 2 THEN tb3.student_table_uuid ELSE NULL END) AS uuids_student_new,
    let sql =
      `
              SELECT 

              SUM(CASE WHEN tb3.student_status THEN 1 ELSE 0 END) AS total_student_all,
              GROUP_CONCAT(CASE WHEN tb3.student_status THEN tb3.student_table_uuid ELSE NULL END) AS uuids_student_all,
              
			        SUM(CASE WHEN tb3.student_status && tb3.gender = 1  THEN 1 ELSE 0 END) AS total_student_all_man,
              GROUP_CONCAT(CASE WHEN tb3.student_status && tb3.gender = 1 THEN tb3.student_table_uuid ELSE NULL END) AS uuids_student_all_man,

			        SUM(CASE WHEN tb3.student_status && tb3.gender = 2  THEN 1 ELSE 0 END) AS total_student_all_female,
              GROUP_CONCAT(CASE WHEN tb3.student_status && tb3.gender = 2 THEN tb3.student_table_uuid ELSE NULL END) AS uuids_student_all_female,

              SUM(CASE WHEN tb3.student_status = 2 THEN 1 ELSE 0 END) AS total_student_new,
              GROUP_CONCAT(CASE WHEN tb3.student_status = 2 THEN tb3.student_table_uuid ELSE NULL END) AS uuids_student_new,
              SUM(CASE WHEN tb3.student_status = 2 && tb3.gender = 1 THEN 1 ELSE 0 END) AS total_student_new_man,
              SUM(CASE WHEN tb3.student_status = 2 && tb3.gender = 2 THEN 1 ELSE 0 END) AS total_student_new_female,

              SUM(CASE WHEN tb3.student_status = 6 THEN 1 ELSE 0 END) AS total_student_finish,
              GROUP_CONCAT(CASE WHEN tb3.student_status = 6 THEN tb3.student_table_uuid ELSE NULL END) AS uuids_student_finish,
			        SUM(CASE WHEN tb3.student_status = 6 && tb3.gender = 1 THEN 1 ELSE 0 END) AS total_student_finish_man,
              SUM(CASE WHEN tb3.student_status = 6 && tb3.gender = 2 THEN 1 ELSE 0 END) AS total_student_finish_female,

              SUM(CASE WHEN tb3.student_status = 9 THEN 1 ELSE 0 END) AS total_student_continuing,
              GROUP_CONCAT(CASE WHEN tb3.student_status = 9 THEN tb3.student_table_uuid ELSE NULL END) AS uuids_student_continuing,
			        SUM(CASE WHEN tb3.student_status = 9 && tb3.gender = 1 THEN 1 ELSE 0 END) AS total_student_continuing_man,
              SUM(CASE WHEN tb3.student_status = 9 && tb3.gender = 2 THEN 1 ELSE 0 END) AS total_student_continuing_female,

              SUM(CASE WHEN tb3.student_status = 10 THEN 1 ELSE 0 END) AS total_student_drop_out,
              GROUP_CONCAT(CASE WHEN tb3.student_status = 10 THEN tb3.student_table_uuid ELSE NULL END) AS uuids_student_drop_out,
			        SUM(CASE WHEN tb3.student_status = 10 && tb3.gender = 1 THEN 1 ELSE 0 END) AS total_student_drop_out_man,
              SUM(CASE WHEN tb3.student_status = 10 && tb3.gender = 2 THEN 1 ELSE 0 END) AS total_student_drop_out_female

              FROM ${db["base"]}.tb_school AS tb1
              LEFT JOIN ${db["base"]}.tb_school_group AS tb2 ON tb1.school_group_table_uuid = tb2.school_group_table_uuid
              LEFT JOIN ${db["base"]}.tb_student AS tb3 ON tb1.school_table_uuid = tb3.school_table_uuid
              LEFT JOIN ${db["base"]}.tb_co_education as tb4 ON (tb3.co_education_table_uuid COLLATE utf8mb4_0900_ai_ci = tb4.co_education_table_uuid COLLATE utf8mb4_0900_ai_ci)
              LEFT JOIN ${db["base"]}.tb_parent as tb5 ON (tb3.parent_table_uuid = tb5.parent_table_uuid)
              WHERE 1
              ${mTools.getCondition(school_table_uuid)}
              ${mTools.getCheckCondition(check_school_table_uuid)}
              ${str_all}
                ORDER BY tb2.school_group_name ;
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

Task.getReportStudentTalenBy = function getReportStudentTalenBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  let str_all = ""
  if(data.school_group_table_uuid != "" && data.school_group_table_uuid != null){
    str_all += `AND tb1.school_group_table_uuid = ${connection.escape(data.school_group_table_uuid)}`
  }
  if(data.school_table_uuid != "" && data.school_table_uuid != null){
    str_all += `AND tb1.school_table_uuid = ${connection.escape(data.school_table_uuid)}`
  }
  if(data.year_class_table_uuid != "" && data.year_class_table_uuid != null){
    str_all += `AND tb3.year_class_table_uuid = ${connection.escape(data.year_class_table_uuid)}`
  }
  if(data.classroom_table_uuid != "" && data.classroom_table_uuid != null){
    str_all += `AND tb3.classroom_table_uuid = ${connection.escape(data.classroom_table_uuid)}`
  }
  if(data.group_year_class_select != "" && data.group_year_class_select != null){
    str_all += `AND tb3.year_class_table_uuid IN (${data.group_year_class_select
      .map((id) => connection.escape(id))
      .join(", ")})`
  }
  return new Promise((resolve, reject) => {
    let sql =
      `   
    SELECT
    SUM(CASE WHEN tb4.music IS NOT NULL AND tb4.music != '' THEN 1 ELSE 0 END) AS total_music,
    SUM(CASE WHEN tb4.sport IS NOT NULL AND tb4.sport != '' THEN 1 ELSE 0 END) AS total_sport,
    SUM(CASE WHEN tb4.communicate IS NOT NULL AND tb4.communicate != '' THEN 1 ELSE 0 END) AS total_communicate,
    SUM(CASE WHEN tb4.art IS NOT NULL AND tb4.art != '' THEN 1 ELSE 0 END) AS total_art,
    SUM(CASE WHEN tb4.etc IS NOT NULL AND tb4.etc != '' THEN 1 ELSE 0 END) AS total_etc,
	  GROUP_CONCAT(CASE WHEN tb4.music IS NOT NULL AND tb4.music != '' THEN tb3.student_table_uuid ELSE NULL END) AS music_uuids,
    GROUP_CONCAT(CASE WHEN tb4.sport IS NOT NULL AND tb4.sport != '' THEN tb3.student_table_uuid ELSE NULL END) AS sport_uuids,
    GROUP_CONCAT(CASE WHEN tb4.communicate IS NOT NULL AND tb4.communicate != '' THEN tb3.student_table_uuid ELSE NULL END) AS communicate_uuids,
    GROUP_CONCAT(CASE WHEN tb4.art IS NOT NULL AND tb4.art != '' THEN tb3.student_table_uuid ELSE NULL END) AS art_uuids,
    GROUP_CONCAT(CASE WHEN tb4.etc IS NOT NULL AND tb4.etc != '' THEN tb3.student_table_uuid ELSE NULL END) AS etc_uuids
FROM ${db["base"]}.tb_school AS tb1
LEFT JOIN ${db["base"]}.tb_school_group AS tb2 ON tb1.school_group_table_uuid = tb2.school_group_table_uuid
LEFT JOIN ${db["base"]}.tb_student AS tb3 ON tb1.school_table_uuid = tb3.school_table_uuid
LEFT JOIN ${db["base"]}.tb_talent AS tb4 ON (tb3.talent_table_uuid COLLATE utf8mb4_0900_ai_ci = tb4.talent_table_uuid COLLATE utf8mb4_0900_ai_ci)
WHERE 1 

${mTools.getCondition(school_table_uuid)}
${mTools.getCheckCondition(check_school_table_uuid)}
${str_all}
ORDER BY tb2.school_group_name;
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

Task.getReportStudentDefectivenessBy = function getReportStudentDefectivenessBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  let str_all = ""
  if(data.school_group_table_uuid != "" && data.school_group_table_uuid != null){
    str_all += `AND tb1.school_group_table_uuid = ${connection.escape(data.school_group_table_uuid)}`
  }
  if(data.school_table_uuid != "" && data.school_table_uuid != null){
    str_all += `AND tb1.school_table_uuid = ${connection.escape(data.school_table_uuid)}`
  }
  if(data.year_class_table_uuid != "" && data.year_class_table_uuid != null){
    str_all += `AND tb3.year_class_table_uuid = ${connection.escape(data.year_class_table_uuid)}`
  }
  if(data.classroom_table_uuid != "" && data.classroom_table_uuid != null){
    str_all += `AND tb3.classroom_table_uuid = ${connection.escape(data.classroom_table_uuid)}`
  }
  if(data.group_year_class_select != "" && data.group_year_class_select != null){
    str_all += `AND tb3.year_class_table_uuid IN (${data.group_year_class_select
      .map((id) => connection.escape(id))
      .join(", ")})`
  }
  return new Promise((resolve, reject) => {
    let sql =
      `
              SELECT 
              SUM(CASE WHEN tb4.vision_defectiveness = 1   THEN 1 ELSE 0 END) AS vision_total,
              GROUP_CONCAT(CASE WHEN tb4.vision_defectiveness = 1 THEN tb3.student_table_uuid ELSE NULL END ) AS  vision_uuids,

              SUM(CASE WHEN tb4.heard_defectiveness = 1   THEN 1 ELSE 0 END) AS heard_total,
              GROUP_CONCAT(CASE WHEN tb4.heard_defectiveness = 1 THEN tb3.student_table_uuid ELSE NULL END ) AS  heard_uuids,

              SUM(CASE WHEN tb4.intelligence_defectiveness = 1   THEN 1 ELSE 0 END) AS intelligence_total,
              GROUP_CONCAT(CASE WHEN tb4.intelligence_defectiveness = 1 THEN tb3.student_table_uuid ELSE NULL END ) AS  intelligence_uuids,

              SUM(CASE WHEN tb4.physical_defectiveness = 1   THEN 1 ELSE 0 END) AS physical_total,
              GROUP_CONCAT(CASE WHEN tb4.physical_defectiveness = 1 THEN tb3.student_table_uuid ELSE NULL END ) AS  physical_uuids,

              SUM(CASE WHEN tb4.learn_defectiveness = 1   THEN 1 ELSE 0 END) AS learn_total,
              GROUP_CONCAT(CASE WHEN tb4.learn_defectiveness = 1 THEN tb3.student_table_uuid ELSE NULL END ) AS  learn_uuids,

              SUM(CASE WHEN tb4.behavior_defectiveness = 1   THEN 1 ELSE 0 END) AS behavior_total,
              GROUP_CONCAT(CASE WHEN tb4.behavior_defectiveness = 1 THEN tb3.student_table_uuid ELSE NULL END ) AS  behavior_uuids,

              SUM(CASE WHEN tb4.communicate_defectiveness = 1   THEN 1 ELSE 0 END) AS communicate_total,
              GROUP_CONCAT(CASE WHEN tb4.communicate_defectiveness = 1 THEN tb3.student_table_uuid ELSE NULL END ) AS  communicate_uuids,

              SUM(CASE WHEN tb4.autism_defectiveness = 1   THEN 1 ELSE 0 END) AS autism_total,
              GROUP_CONCAT(CASE WHEN tb4.autism_defectiveness = 1 THEN tb3.student_table_uuid ELSE NULL END ) AS  autism_uuids,

              SUM(CASE WHEN tb4.duplicate_defectiveness = 1   THEN 1 ELSE 0 END) AS duplicate_total,
              GROUP_CONCAT(CASE WHEN tb4.duplicate_defectiveness = 1 THEN tb3.student_table_uuid ELSE NULL END ) AS  duplicate_uuids

              FROM ${db["base"]}.tb_school AS tb1
              LEFT JOIN ${db["base"]}.tb_school_group AS tb2 ON tb1.school_group_table_uuid = tb2.school_group_table_uuid
              LEFT JOIN ${db["base"]}.tb_student AS tb3 ON tb1.school_table_uuid = tb3.school_table_uuid
              LEFT JOIN ${db["base"]}.tb_co_education as tb4 ON (tb3.co_education_table_uuid COLLATE utf8mb4_0900_ai_ci = tb4.co_education_table_uuid COLLATE utf8mb4_0900_ai_ci)
              WHERE 1  
        
              ${mTools.getCondition(school_table_uuid)}
              ${mTools.getCheckCondition(check_school_table_uuid)}
              ${str_all}
                ORDER BY tb2.school_group_name ;
                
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

Task.getReportStudentScholarshipBy = function getReportStudentScholarshipBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  let str_all = ""
  if(data.school_group_table_uuid != "" && data.school_group_table_uuid != null){
    str_all += `AND tb1.school_group_table_uuid = ${connection.escape(data.school_group_table_uuid)}`
  }
  if(data.school_table_uuid != "" && data.school_table_uuid != null){
    str_all += `AND tb1.school_table_uuid = ${connection.escape(data.school_table_uuid)}`
  }
  if(data.year_class_table_uuid != "" && data.year_class_table_uuid != null){
    str_all += `AND tb5.year_class_table_uuid = ${connection.escape(data.year_class_table_uuid)}`
  }
  if(data.classroom_table_uuid != "" && data.classroom_table_uuid != null){
    str_all += `AND tb5.classroom_table_uuid = ${connection.escape(data.classroom_table_uuid)}`
  }
  if(data.group_year_class_select != "" && data.group_year_class_select != null){
    str_all += `AND tb5.year_class_table_uuid IN (${data.group_year_class_select
      .map((id) => connection.escape(id))
      .join(", ")})`
  }
  return new Promise((resolve, reject) => {
    let sql =
        `
          SELECT
          IFNULL(SUM(CASE WHEN tb2.scholarship_type = "1" THEN 1 ELSE 0 END), 0) AS total_scholarship_1,
          GROUP_CONCAT(CASE WHEN tb2.scholarship_type = "1" THEN tb3.student_table_uuid ELSE NULL END) AS scholarship_uuids_1,

          IFNULL(SUM(CASE WHEN tb2.scholarship_type = "2" THEN 1 ELSE 0 END), 0) AS total_scholarship_2,
          GROUP_CONCAT(CASE WHEN tb2.scholarship_type = "2" THEN tb3.student_table_uuid ELSE NULL END) AS scholarship_uuids_2,

          IFNULL(SUM(CASE WHEN tb2.scholarship_type = "3" THEN 1 ELSE 0 END), 0) AS total_scholarship_3,
          GROUP_CONCAT(CASE WHEN tb2.scholarship_type = "3" THEN tb3.student_table_uuid ELSE NULL END) AS scholarship_uuids_3,

          IFNULL(SUM(CASE WHEN tb2.scholarship_type = "4" THEN 1 ELSE 0 END), 0) AS total_scholarship_4,
          GROUP_CONCAT(CASE WHEN tb2.scholarship_type = "4" THEN tb3.student_table_uuid ELSE NULL END) AS scholarship_uuids_4

          FROM ${db["base"]}.tb_scholarship AS tb2
          LEFT JOIN ${db["base"]}.tb_student_in_scholarship AS tb3 ON tb2.scholarship_table_uuid = tb3.scholarship_table_uuid COLLATE utf8mb4_general_ci 
          LEFT JOIN ${db["base"]}.tb_school AS tb1 ON tb1.school_table_uuid = tb2.school_table_uuid COLLATE utf8mb4_general_ci
          LEFT JOIN ${db["base"]}.tb_school_group AS tb4 ON tb1.school_group_table_uuid = tb4.school_group_table_uuid COLLATE utf8mb4_general_ci
          LEFT JOIN ${db["base"]}.tb_student AS tb5 ON tb3.student_table_uuid = tb5.student_table_uuid COLLATE utf8mb4_general_ci
          WHERE 1
          ${mTools.getCondition(school_table_uuid)}
          ${mTools.getCheckCondition(check_school_table_uuid)}
          ${str_all}
          ORDER BY tb4.school_group_name ;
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

Task.getReportStudentAwardBy = function getReportStudentAwardBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  let str_all = ""
  if(data.school_group_table_uuid != "" && data.school_group_table_uuid != null){
    str_all += `AND tb1.school_group_table_uuid = ${connection.escape(data.school_group_table_uuid)}`
  }
  if(data.school_table_uuid != "" && data.school_table_uuid != null){
    str_all += `AND tb1.school_table_uuid = ${connection.escape(data.school_table_uuid)}`
  }
  return new Promise((resolve, reject) => {
    let sql =
      `
      SELECT 

      SUM(CASE WHEN tb3.award_type = 1 THEN 1 ELSE 0 END) AS music_total,
      GROUP_CONCAT(CASE WHEN  tb3.award_type = 1 THEN tb3.award_table_uuid ELSE NULL END ) AS  music_uuids,

      SUM(CASE WHEN tb3.award_type = 2 THEN 1 ELSE 0 END) AS sport_total,
      GROUP_CONCAT(CASE WHEN  tb3.award_type = 2 THEN tb3.award_table_uuid ELSE NULL END ) AS  sport_uuids,

      SUM(CASE WHEN tb3.award_type = 3 THEN 1 ELSE 0 END) AS activity_total,
      GROUP_CONCAT(CASE WHEN  tb3.award_type = 3 THEN tb3.award_table_uuid ELSE NULL END ) AS  activity_uuids,

      SUM(CASE WHEN tb3.award_type = 4 THEN 1 ELSE 0 END) AS academic_total,
      GROUP_CONCAT(CASE WHEN  tb3.award_type = 4 THEN tb3.award_table_uuid ELSE NULL END ) AS  academic_uuids

      FROM ${db["base"]}.tb_school AS tb1
      LEFT JOIN ${db["base"]}.tb_school_group AS tb2 ON tb1.school_group_table_uuid = tb2.school_group_table_uuid
      LEFT JOIN ${db["base"]}.tb_award AS tb3 ON tb1.school_table_uuid = tb3.school_table_uuid
      WHERE 1  
      AND award_status = "3"
      ${mTools.getCondition(school_table_uuid)}
      ${mTools.getCheckCondition(check_school_table_uuid)}
      ${str_all}
        ORDER BY tb2.school_group_name ;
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
