const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")
const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}

Task.getScoreBy = function getScoreBy(data, connection) {

  return new Promise((resolve, reject) => {
    let condition = ''
   if(data.academic_year_name != '' && data.academic_year_name != null) {
    condition += ` AND tb1.academic_year_name = ${connection.escape(data.academic_year_name)} `
   }
   if(data.academic_year_term != '' && data.academic_year_term != null) {
    condition += ` AND tb1.academic_year_term = ${connection.escape(data.academic_year_term)} `
   }
   if(data.student_table_uuid != '' && data.student_table_uuid != null) {
    condition += ` AND tb1.student_table_uuid IN (${data.student_table_uuid
      .map((id) => connection.escape(id))
      .join(", ")} )`
   }
   if(data.subject_table_uuid != '' && data.subject_table_uuid != null) {
    condition += ` AND tb1.subject_table_uuid = ${connection.escape(data.subject_table_uuid)} `
   }
    let sql = `SELECT 
                tb1.*,
                tb2.first_name,
                tb2.last_name,
                tb2.last_name,
                tb2.student_code,
                tb2.birthday,
                tb2.gender,
                tb4.*
                FROM ${db["base"]}.tb_score AS tb1
                LEFT JOIN ${db["base"]}.tb_student as tb2 on tb1.student_table_uuid = tb2.student_table_uuid
                LEFT JOIN ${db["base"]}.tb_attachment as tb3 on tb2.school_table_uuid = tb3.ref_id
                LEFT JOIN ${db["base"]}.tb_title_score as tb4 on tb1.title_score_table_uuid = tb4.title_score_table_uuid
                WHERE 1
                ${condition}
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

Task.getScoreById = function getScoreById(data, connection) {
  return new Promise((resolve, reject) => {
    let condition = ''
   if(data.academic_year_name != '' || data.academic_year_name === undefined) {
    condition += ` AND academic_year_name = ${connection.escape(data.academic_year_name)} `
   }
   if(data.academic_year_term != '' || data.academic_year_term === undefined) {
    condition += ` AND academic_year_term = ${connection.escape(data.academic_year_term)} `
   }
    let sql = `SELECT 
                tb.*,
                tb1.first_name,
                tb1.last_name,
                tb1.last_name,
                tb1.student_code,
                tb1.birthday,
                tb1.gender,
                tb4.base64,
                IFNULL(
                  (SELECT tb2.subject_name FROM ${db["base"]}.tb_subject AS tb2
                  WHERE tb.subject_table_uuid = tb2.subject_table_uuid  COLLATE utf8mb4_general_ci),
                  NULL
                ) AS subject_name,
                IFNULL(
                  (SELECT tb2.subject_code FROM ${db["base"]}.tb_subject AS tb2
                  WHERE tb.subject_table_uuid = tb2.subject_table_uuid  COLLATE utf8mb4_general_ci),
                  NULL
                ) AS subject_code,
                IFNULL(
                  (SELECT tb3.hr_amount FROM ${db["base"]}.tb_activity AS tb3
                  WHERE tb.subject_table_uuid = tb3.activity_table_uuid  COLLATE utf8mb4_general_ci),
                  NULL
                ) AS hr_amount,
                IFNULL(
                  (SELECT tb3.activity_table_uuid FROM ${db["base"]}.tb_activity AS tb3
                  WHERE tb.subject_table_uuid = tb3.activity_table_uuid  COLLATE utf8mb4_general_ci),
                  NULL
                ) AS activity_table_uuid,
                IFNULL(
                  (SELECT tb3.activity_name FROM ${db["base"]}.tb_activity AS tb3
                  WHERE tb.subject_table_uuid = tb3.activity_table_uuid  COLLATE utf8mb4_general_ci),
                  NULL
                ) AS activity_name,
                IFNULL(
                  (SELECT tb3.activity_type FROM ${db["base"]}.tb_activity AS tb3
                  WHERE tb.subject_table_uuid = tb3.activity_table_uuid  COLLATE utf8mb4_general_ci),
                  NULL
                ) AS activity_type,
                IFNULL(
                  (SELECT tb3.activity_code FROM ${db["base"]}.tb_activity AS tb3
                  WHERE tb.subject_table_uuid = tb3.activity_table_uuid  COLLATE utf8mb4_general_ci),
                  NULL
                ) AS activity_code
                FROM ${db["base"]}.tb_score AS tb 
                INNER JOIN ${db["base"]}.tb_student as tb1 on tb.student_table_uuid = tb1.student_table_uuid
                LEFT JOIN ${db["base"]}.tb_attachment as tb4 on tb1.school_table_uuid = tb4.ref_id
                WHERE title_score_table_uuid = ${connection.escape(data.title_score_table_uuid)} 
                ${condition}
                ORDER BY tb1.student_code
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

Task.insertScore = function insertScore(data, connection) {
  return new Promise((resolve, reject) => {
    const title_score_table_uuid = uuidv4()
    const max_score = data.max_score != "" && data.max_score != null ? `max_score = '[${data.max_score}]',` : `max_score = '[]',`
    const disabled = data.disabled != "" && data.disabled != null ? `disabled = '[${data.disabled}]',` : `disabled = '[]',`
    // const title_score_name = data.title_score_name != "" && data.title_score_name != null ? `title_score_name = '[${data.title_score_name}]',` : `title_score_name = '[""]',`
    const title_score_name_array = data.title_score_name ? data.title_score_name.map(name => name ? `"${name}"` : '""') : ['""'];
    const title_score_name = `title_score_name = '[${title_score_name_array.join(',')}]',`;
    console.log('title_score_name', title_score_name)
    let sql = `INSERT INTO ${db["base"]}.tb_title_score SET 
        title_score_table_uuid = ${connection.escape(title_score_table_uuid)},
        ${max_score}
        ${disabled} 
        ${title_score_name} 
        subject_table_uuid = ${connection.escape(data.subject_table_uuid)},
        classroom_table_uuid = ${connection.escape(data.classroom_table_uuid)},
        school_table_uuid = ${connection.escape(data.school_table_uuid)},
        is_active = 1,
        create_date = now(),
        create_by = ${connection.escape(data.username)};
        `
    if (data.student != "") {
      data.student?.map((item) => {
        const score_table_uuid = uuidv4()
        sql += `
            INSERT INTO ${db["base"]}.tb_score SET
            score_table_uuid = ${connection.escape(score_table_uuid)},
            student_table_uuid = ${connection.escape(item.student_table_uuid)},
            title_score_table_uuid = ${connection.escape(title_score_table_uuid)},
            score = '[${item.score}]', 
            total_score = ${connection.escape(item.total_score)}, 
            score_status = ${connection.escape(item.score_status)}, 
            school_table_uuid = ${connection.escape(item.score_table_uuid)},
            subject_table_uuid = ${connection.escape(data.subject_table_uuid)},
            academic_year_name = ${connection.escape(data.academic_year_name)},
            academic_year_term = ${connection.escape(data.academic_year_term)},
            period_type = ${connection.escape(data.period_type)},  
            characteristics = ${connection.escape(item.characteristics)},
            read_analysis = ${connection.escape(item.read_analysis)},
            create_by = ${connection.escape(data.username)};
            `
      })
      connection.query(sql, (err, res) => {
        if (err) {
          reject({ data: [], require: false, err: err })
        } else {
          resolve({ data: { insertId: res.insertId }, require: true })
        }
      })
    } else {
      resolve({ data: [], require: true })
    }
  })
}
function surroundValuesWithDoubleQuotes(inputString) {
  let value = inputString.map(function (item) {
    return '"' + item + '"';
  });
  return value 
}
Task.updateScoreById = function updateScoreById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_title_score SET 
        update_date = now(),
        title_score_name = '[${surroundValuesWithDoubleQuotes(data.title_score_name)}]',
        max_score = "[${data.max_score}]",
        disabled = '[${data.disabled}]',
        update_by = ${connection.escape(data.username)}
        WHERE title_score_table_uuid = ${connection.escape(
          data.title_score_table_uuid
        )};
        `
    if (data.student != "") {
      data.student?.map((item) => {
        sql += `
            UPDATE ${db["base"]}.tb_score SET 
            score = '[${item.score}]',
            total_score = ${connection.escape(item.total_score)},
            score_status = ${connection.escape(item.score_status)},
            subject_table_uuid = ${connection.escape(data.subject_table_uuid)},
            academic_year_name = ${connection.escape(data.academic_year_name)},
            academic_year_term = ${connection.escape(data.academic_year_term)},
            period_type = ${connection.escape(data.period_type)},
            characteristics = ${connection.escape(item.characteristics)},
            read_analysis = ${connection.escape(item.read_analysis)},
            update_by = ${connection.escape(item.username)}
            WHERE student_table_uuid = ${connection.escape(item.student_table_uuid)} AND title_score_table_uuid = ${connection.escape(item.title_score_table_uuid)};
            `
      })
      connection.query(sql, (err, res) => {
        if (err) {
          reject({ data: [], require: false, err: err })
        } else {
          resolve({ data: { insertId: res.insertId }, require: true })
        }
      })
    } else {
      resolve({ data: [], require: true })
    }
  })
}
Task.deleteScoreById = function deleteScoreById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${
      db["base"]
    }.tb_attachment WHERE ref_id = ${connection.escape(data.ref_id)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

// activity

Task.getScoreActivityBy = function getScoreActivityBy(data, connection) {

  return new Promise((resolve, reject) => {
    let condition = ''
   if(data.academic_year_name != '' || data.academic_year_name === undefined) {
    condition += ` AND academic_year_name = ${connection.escape(data.academic_year_name)} `
   }
   if(data.academic_year_term != '' || data.academic_year_term === undefined) {
    condition += ` AND academic_year_term = ${connection.escape(data.academic_year_term)} `
   }
    let sql = `SELECT 
                tb.*,
                tb1.first_name,
                tb1.last_name,
                tb1.last_name,
                tb1.student_code,
                tb1.birthday,
                tb1.gender,
                tb4.base64,
                IFNULL(
                  (SELECT tb2.subject_name FROM ${db["base"]}.tb_subject AS tb2
                  WHERE tb.subject_table_uuid = tb2.subject_table_uuid  COLLATE utf8mb4_general_ci),
                  NULL
                ) AS subject_name,
                IFNULL(
                  (SELECT tb2.subject_code FROM ${db["base"]}.tb_subject AS tb2
                  WHERE tb.subject_table_uuid = tb2.subject_table_uuid  COLLATE utf8mb4_general_ci),
                  NULL
                ) AS subject_code,
                IFNULL(
                  (SELECT tb3.hr_amount FROM ${db["base"]}.tb_activity AS tb3
                  WHERE tb.subject_table_uuid = tb3.activity_table_uuid  COLLATE utf8mb4_general_ci),
                  NULL
                ) AS hr_amount,
                IFNULL(
                  (SELECT tb3.activity_table_uuid FROM ${db["base"]}.tb_activity AS tb3
                  WHERE tb.subject_table_uuid = tb3.activity_table_uuid  COLLATE utf8mb4_general_ci),
                  NULL
                ) AS activity_table_uuid,
                IFNULL(
                  (SELECT tb3.activity_name FROM ${db["base"]}.tb_activity AS tb3
                  WHERE tb.subject_table_uuid = tb3.activity_table_uuid  COLLATE utf8mb4_general_ci),
                  NULL
                ) AS activity_name,
                IFNULL(
                  (SELECT tb3.activity_type FROM ${db["base"]}.tb_activity AS tb3
                  WHERE tb.subject_table_uuid = tb3.activity_table_uuid  COLLATE utf8mb4_general_ci),
                  NULL
                ) AS activity_type,
                IFNULL(
                  (SELECT tb3.activity_code FROM ${db["base"]}.tb_activity AS tb3
                  WHERE tb.subject_table_uuid = tb3.activity_table_uuid  COLLATE utf8mb4_general_ci),
                  NULL
                ) AS activity_code
                FROM ${db["base"]}.tb_score AS tb 
                INNER JOIN ${db["base"]}.tb_student as tb1 on tb.student_table_uuid = tb1.student_table_uuid
                LEFT JOIN ${db["base"]}.tb_attachment as tb4 on tb1.school_table_uuid = tb4.ref_id
                WHERE subject_table_uuid = ${connection.escape(data.subject_table_uuid)} 
                ${condition}
                ORDER BY tb1.student_code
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

Task.insertScoreActivity = function insertScoreActivity(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = ""
    if (data.student != "") {
      data.student?.map((item) => {
        const score_table_uuid = uuidv4()
        sql += `
            INSERT INTO ${db["base"]}.tb_score SET
            score_table_uuid = ${connection.escape(score_table_uuid)},
            student_table_uuid = ${connection.escape(item.student_table_uuid)},
            score = '[]', 
            total_score = ${connection.escape(item.total_score)}, 
            school_table_uuid = ${connection.escape(item.score_table_uuid)},
            subject_table_uuid = ${connection.escape(data.subject_table_uuid)},
            academic_year_name = ${connection.escape(data.academic_year_name)},
            academic_year_term = ${connection.escape(data.academic_year_term)},
            period_type = ${connection.escape(data.period_type)},  
            create_by = ${connection.escape(data.username)};
            `
      })
      connection.query(sql, (err, res) => {
        if (err) {
          reject({ data: [], require: false, err: err })
        } else {
          resolve({ data: { insertId: res.insertId }, require: true })
        }
      })
    } else {
      resolve({ data: [], require: true })
    }
  })
}

Task.updateScoreActivityById = function updateScoreActivityById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = ""
    if (data.student != "") {
      data.student?.map((item) => {
        sql += `
            UPDATE ${db["base"]}.tb_score SET 
            score = '[]',
            total_score = ${connection.escape(item.total_score)},
            subject_table_uuid = ${connection.escape(data.subject_table_uuid)},
            academic_year_name = ${connection.escape(data.academic_year_name)},
            academic_year_term = ${connection.escape(data.academic_year_term)},
            period_type = ${connection.escape(data.period_type)},
            update_by = ${connection.escape(item.username)}
            WHERE student_table_uuid = ${connection.escape(item.student_table_uuid)} AND score_table_uuid = ${connection.escape(item.score_table_uuid)};
            `
      })

      connection.query(sql, (err, res) => {
        if (err) {
          reject({ data: [], require: false, err: err })
        } else {
          resolve({ data: { insertId: res.insertId }, require: true })
        }
      })
    } else {
      resolve({ data: [], require: true })
    }
  })
}

module.exports = Task
