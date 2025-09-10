// models/base/school.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}

Task.getAbilityToStudyBy = function getAbilityToStudyBy(data, connection) {
    return new Promise((resolve, reject) => {
        let str_classroom_table_uuid = ""
        let str_subject_table_uuid = ""
        let str_academic_year_term = ""
        let str_academic_year_name = ""
        if (data.classroom_table_uuid) {
            str_classroom_table_uuid = `AND tb1.classroom_table_uuid = ${connection.escape(data.classroom_table_uuid)}`
        }
        if (data.subject_table_uuid) {
            str_subject_table_uuid = `AND tb1.subject_table_uuid = ${connection.escape(data.subject_table_uuid)}`
        }
        if (data.academic_year_term) {
            str_academic_year_term = `AND tb1.academic_year_term = ${connection.escape(data.academic_year_term)}`
        }
        if (data.academic_year_name) {
            str_academic_year_name = `AND tb1.academic_year_name = ${connection.escape(data.academic_year_name)}`
        }
        let sql = `
            SELECT 
            tb1.*
            FROM ${db["base"]}.tb_ability_to_study AS tb1 
            where 1 
            ` + str_classroom_table_uuid + `
            ` + str_subject_table_uuid + `
            ` + str_academic_year_term + `
            ` + str_academic_year_name + `
            ;`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.getAbilityToStudyById = function getAbilityToStudyById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_ability_to_study AS tb WHERE ability_to_study_table_uuid = 
        ${connection.escape(data.ability_to_study_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertAbilityToStudy = function insertAbilityToStudy(data, connection) {
    return new Promise((resolve, reject) => {
      const ability_to_study_table_uuid = uuidv4()
      let sql = `INSERT INTO ${db["base"]}.tb_ability_to_study 
                (
                    ability_to_study_table_uuid, ability_to_data, classroom_table_uuid, subject_table_uuid, ability_name_1, 
                    ability_name_2, ability_name_3, ability_name_4, ability_name_5,
                    academic_year_name, academic_year_term, is_active, create_date, create_by
                ) 
                VALUES (
                    ${connection.escape(ability_to_study_table_uuid)},
                    ${connection.escape(data.ability_to_data)},
                    ${connection.escape(data.classroom_table_uuid)},
                    ${connection.escape(data.subject_table_uuid)},
                    ${connection.escape(data.ability_name_1)},
                    ${connection.escape(data.ability_name_2)},
                    ${connection.escape(data.ability_name_3)},
                    ${connection.escape(data.ability_name_4)},
                    ${connection.escape(data.ability_name_5)},
                    ${connection.escape(data.academic_year_name)},
                    ${connection.escape(data.academic_year_term)},
                    true,
                    now(),
                    ${connection.escape(data.create_by)}
                    );`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.updateAbilityToStudyById = function updateAbilityToStudyById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
                    UPDATE ${db["base"]}.tb_ability_to_study SET
                    ability_to_data = ${connection.escape(data.ability_to_data)},
                    ability_name_1 = ${connection.escape(data.ability_name_1)},
                    ability_name_2 = ${connection.escape(data.ability_name_2)},
                    ability_name_3 = ${connection.escape(data.ability_name_3)},
                    ability_name_4 = ${connection.escape(data.ability_name_4)},
                    ability_name_5 = ${connection.escape(data.ability_name_5)},
                    classroom_table_uuid = ${connection.escape(data.classroom_table_uuid)},
                    subject_table_uuid = ${connection.escape(data.subject_table_uuid)},
                    academic_year_name = ${connection.escape(data.academic_year_name)},
                    academic_year_term = ${connection.escape(data.academic_year_term)},
                    update_date = now(),
                    update_by = ${connection.escape(data.update_by)}
                    WHERE ability_to_study_table_uuid = ${connection.escape(data.ability_to_study_table_uuid)}
                ;`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.deleteAbilityToStudyById = function deleteAbilityToStudyById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_ability_to_study WHERE ability_to_study_table_uuid = ${connection.escape(data.ability_to_study_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.getAbilityToStudyPP6By = function getAbilityToStudyBy(data, connection) {
    return new Promise((resolve, reject) => {
        let str_classroom_table_uuid = ""
        let str_subject_table_uuid = ""
        let str_academic_year_term = ""
        let str_academic_year_name = ""
        if (data.classroom_table_uuid) {
            str_classroom_table_uuid = `AND tb1.classroom_table_uuid = ${connection.escape(data.classroom_table_uuid.classroom_table_uuid)}`
        }
        if (data.subject_table_uuid) {
            str_subject_table_uuid = `AND tb1.subject_table_uuid = ${connection.escape(data.subject_table_uuid.subject_table_uuid)}`
        }
        if (data.academic_year_term) {
            str_academic_year_term = `AND tb1.academic_year_term = ${connection.escape(data.academic_year_term)}`
        }
        if (data.academic_year_name) {
            str_academic_year_name = `AND tb1.academic_year_name = ${connection.escape(data.academic_year_name)}`
        }
        let sql = `
            SELECT 
            tb1.*
            FROM ${db["base"]}.tb_ability_to_study AS tb1 
            where 1 
            ` + str_classroom_table_uuid + `
            ` + str_subject_table_uuid + `
            ` + str_academic_year_term + `
            ` + str_academic_year_name + `
            ;`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertAbilityScore = function insertAbilityScore(data, connection) {
    return new Promise((resolve, reject) => {
      const title_score_table_uuid = uuidv4()
      let sql = `INSERT INTO ${db["base"]}.tb_title_score SET 
          title_score_table_uuid = ${connection.escape(title_score_table_uuid)},
          max_score = '[]',
          disabled = '[]',
          title_score_name = '[]',
          subject_table_uuid = ${connection.escape(data.subject_table_uuid)},
          classroom_table_uuid = ${connection.escape(data.classroom_table_uuid)},
          school_table_uuid = ${connection.escape(data.school_table_uuid)},
          is_active = 1,
          create_date = now(),
          create_by = ${connection.escape(data.create_by)};
          `
      if (data.student != "") {
        data.student?.map((item) => {
          const score_table_uuid = uuidv4()
          sql += `
              INSERT INTO ${db["base"]}.tb_score SET
              score_table_uuid = ${connection.escape(score_table_uuid)},
              student_table_uuid = ${connection.escape(item.student_table_uuid)},
              title_score_table_uuid = ${connection.escape(title_score_table_uuid)},
              score = '[]', 
              total_score = ${connection.escape(item.total_score)}, 
              score_status = ${connection.escape(item.score_status)}, 
              school_table_uuid = ${connection.escape(item.score_table_uuid)},
              subject_table_uuid = ${connection.escape(data.subject_table_uuid)},
              academic_year_name = ${connection.escape(data.academic_year_name)},
              academic_year_term = ${connection.escape(data.academic_year_term)},
              period_type = ${connection.escape(data.period_type)},  
              read_analysis = ${connection.escape(item.read_analysis)},
              create_by = ${connection.escape(data.create_by)};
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
Task.updateAbilityScore = function updateAbilityScore(data, connection) {
    return new Promise((resolve, reject) => {
      let sql = ``
      if (data.student != "") {
        data.student?.map((item) => {
          sql += `
              UPDATE ${db["base"]}.tb_score SET 
              subject_table_uuid = ${connection.escape(data.subject_table_uuid)},
              academic_year_name = ${connection.escape(data.academic_year_name)},
              academic_year_term = ${connection.escape(data.academic_year_term)},
              read_analysis = ${connection.escape(item.read_analysis)},
              update_by = ${connection.escape(data.update_by)}
              WHERE student_table_uuid = ${connection.escape(item.student_table_uuid)} AND title_score_table_uuid = ${connection.escape(data.title_score_table_uuid)};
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
module.exports = Task;

