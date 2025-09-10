const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")

const Task = function (subject) {
  this.subject = subject.subject
  this.status = subject.status
  this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools")
const schoolUUIDHelper = require("../../shared/tools/schoolUUIDHelper")
Task.getSubjectBy = function getSubjectBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  return new Promise((resolve, reject) => {
    let str_year_class = ""
    let search_code = ""
    let condition = ''
    if (data.year_class_table_uuid != "" && data.year_class_table_uuid !== undefined) {
      str_year_class += `AND tb1.year_class_table_uuid = ${connection.escape(data.year_class_table_uuid)}`
    }
    if (data.search_code != "" && data.search_code !== undefined) {
      search_code += `AND tb1.subject_code LIKE '${data.search_code}%'`
    }
    if ((data.code_in != "" && data.code_in !== undefined)||data.code === 1) {
      condition += `AND tb1.subject_table_uuid IN (${connection.escape(data.code_in)})`
    }
    let sql = `
                SELECT 
                tb1.*,
                tb2.school_name,
                tb3.learning_sub_group_name,
                tb4.year_class_name
                FROM ${db["base"]}.tb_subject AS tb1
                LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid = tb2.school_table_uuid
                LEFT JOIN ${db["base"]}.tb_learning_sub_group AS tb3 ON tb1.learning_sub_group_table_uuid = tb3.learning_sub_group_table_uuid
                LEFT JOIN ${db["base"]}.tb_year_class AS tb4 ON tb1.year_class_table_uuid = tb4.year_class_table_uuid
                where 1
                ${search_code}
                ${str_year_class}
                ${condition}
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

Task.getSubjectById = function getSubjectById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT 
                tb1.*,
                tb2.school_name,
                tb3.learning_sub_group_name
                FROM ${db["base"]}.tb_subject AS tb1
                LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid = tb2.school_table_uuid
                LEFT JOIN ${db["base"]}.tb_learning_sub_group AS tb3 ON tb1.learning_sub_group_table_uuid = tb3.learning_sub_group_table_uuid
                WHERE subject_table_uuid = ${connection.escape(data.subject_table_uuid)}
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

Task.insertSubject = function insertSubject(data, connection) {
  return new Promise((resolve, reject) => {
    const subject_table_uuid = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_subject SET 
                  subject_table_uuid = ${connection.escape(subject_table_uuid)},
                  subject_code = ${connection.escape(data.subject_code)}, 
                  subject_name = ${connection.escape(data.subject_name)},
                  subject_type = ${connection.escape(data.subject_type)},
                  credit = ${connection.escape(data.credit)}, 
                  school_table_uuid = ${connection.escape(data.school_table_uuid)},
                  learning_sub_group_table_uuid = ${connection.escape(data.learning_sub_group_table_uuid)},
                  year_class_table_uuid = ${connection.escape(data.year_class_table_uuid)},
                  description = ${connection.escape(data.description)},
                  is_active = true, 
                  create_date = now(),
                  create_by = ${connection.escape(data.create_by)},
                  hour = ${connection.escape(data.hour)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: { insertId: res.insertId }, require: true })
      }
    })
  })
}
Task.insertUploadSubject = function insertUploadSubject(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = ""
    const subjectTypeMapping = {
      "วิชาพื้นฐาน": 1,
      "วิชาเพิ่มเติม": 2,
      "วิชาเลือก": 3
  };
    data.staff_list.map((item) => {
      let subject_table_uuid = uuidv4()
      const subjectTypeValue = subjectTypeMapping[item.subject_type] || null;
      sql += `
        INSERT INTO ${db["base"]}.tb_subject SET 
            subject_table_uuid = ${connection.escape(subject_table_uuid)},
            subject_code = ${connection.escape(item.subject_code)},
            subject_name = ${connection.escape(item.subject_name)},
            credit = ${connection.escape(item.credit)},
            school_table_uuid = ${connection.escape(data.school_table_uuid)},
            hour = ${connection.escape(item.hour)},
            subject_type = ${connection.escape(subjectTypeValue)},
            learning_sub_group_table_uuid = (SELECT learning_sub_group_table_uuid FROM ${
              db["base"]
            }.tb_learning_sub_group WHERE learning_sub_group_name = ${connection.escape(
        item.learning_sub_group
      )} AND school_table_uuid = ${connection.escape(data.school_table_uuid)}),
            year_class_table_uuid = (SELECT year_class_table_uuid FROM ${db["base"]}.tb_year_class WHERE school_table_uuid = ${connection.escape(
        data.school_table_uuid
      )} AND year_class_name LIKE 'มัธยมศึกษาปีที่ ${getLastCharacter(item.year_class)}%' LIMIT 1),
            description = ${connection.escape(item.description)},
            is_active = true,
            create_date = now(),
            create_by = ${connection.escape(data.username)};`
    })
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: { insertId: res.insertId }, require: true })
      }
    })
  })
}
function getLastCharacter(data) {
  if (data.length > 0) {
    // return data.charAt(data.length - 1)
    return [...data.trim()].findLast(char => /\d/.test(char)) || null;
  } else {
    return null // Return null for empty or non-string inputs
  }
}
Task.updateSubjectById = function updateSubjectById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_subject SET 
        subject_code = ${connection.escape(data.subject_code)}, 
        subject_name = ${connection.escape(data.subject_name)}, 
        subject_type = ${connection.escape(data.subject_type)}, 
        credit = ${connection.escape(data.credit)}, 
        school_table_uuid = ${connection.escape(data.school_table_uuid)}, 
        year_class_table_uuid = ${connection.escape(data.year_class_table_uuid)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)},
        learning_sub_group_table_uuid = ${connection.escape(data.learning_sub_group_table_uuid)},
        description = ${connection.escape(data.description)},
        hour = ${connection.escape(data.hour)}
        WHERE subject_table_uuid = ${connection.escape(data.subject_table_uuid)}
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

Task.deleteSubjectById = function deleteSubjectById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_subject WHERE subject_table_uuid = ${connection.escape(data.subject_table_uuid)}`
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
