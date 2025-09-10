// models/base/school.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const eNum = require("../../enum/enum")
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper');
Task.getGradeBy = function getGradeBy(data, connection) {
    const check_year_term = schoolUUIDHelper.getCheckYearTermUUID()
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        var str_school = ""
        let str_year_term = ""
        if (data.school_table_uuid) {
            str_school = `AND tb1.school_table_uuid = (${connection.escape(data.school_table_uuid)})`
        }
        if (check_year_term) {
            const academic_year = check_year_term.substring(5, 1)
            const academic_year_term = check_year_term.substring(6, 7)
            str_year_term = `AND tb4.academic_year_name = ${academic_year} AND tb4.academic_year_term = ${academic_year_term}`
        }
        let sql = `
        SELECT DISTINCT
        tb1.*,
        tb2.school_name,
        tb3.classroom_name,
        tb4.academic_year_name,
        tb4.academic_year_term
        FROM ${db["base"]}.tb_title_score AS tb1
        LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid COLLATE utf8mb4_general_ci = tb2.school_table_uuid
        LEFT JOIN ${db["base"]}.tb_classroom AS tb3 ON tb1.classroom_table_uuid COLLATE utf8mb4_general_ci = tb3.classroom_table_uuid
        LEFT JOIN ${db["base"]}.tb_score AS tb4 ON tb1.title_score_table_uuid COLLATE utf8mb4_general_ci = tb4.title_score_table_uuid
        WHERE 1 
              ${str_year_term}
              ${str_school}
              ${mTools.getCondition(school_table_uuid)}
              ${mTools.getCheckCondition(check_school_table_uuid)}
              ORDER BY
              SUBSTRING_INDEX(tb3.classroom_name, '/', 1), 
              CAST(SUBSTRING_INDEX(tb3.classroom_name, '/', -1) AS SIGNED),
              tb3.classroom_name ASC;
              `
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.getGradeStudentClassBy = function getGradeStudentClassBy(data, connection) {
    return new Promise((resolve, reject) => {
        let str_classroom = ""
        let str_year_term = ""
        const check_year_term = schoolUUIDHelper.getCheckYearTermUUID()
        if (data.classroom_table_uuid && data.classroom_table_uuid != "") {
            str_classroom = `AND tb1.classroom_table_uuid = 
            ${connection.escape(data.classroom_table_uuid)}`
        }
        if (check_year_term) {
            const academic_year = check_year_term.substring(5, 1)
            const academic_year_term = check_year_term.substring(6, 7)
            str_year_term = `AND tb2.academic_year_name = ${academic_year} AND tb2.academic_year_term = ${academic_year_term}`
        }
        let sql = `
        SELECT 
        tb1.*,
        tb2.total_score,
        tb2.academic_year_name,
        tb2.academic_year_term,
        tb2.period_type,
        tb3.subject_name,
        tb3.subject_code,
        tb3.subject_type,
        tb3.subject_table_uuid,
        tb3.credit,
        IFNULL(
          (SELECT tb4.learning_sub_group_name FROM ${db["base"]}.tb_learning_sub_group AS tb4
          WHERE tb3.learning_sub_group_table_uuid = tb4.learning_sub_group_table_uuid),
          NULL
        ) AS learning_sub_group_name,
        IFNULL(
          (SELECT tb4.learning_sub_group_table_uuid FROM ${db["base"]}.tb_learning_sub_group AS tb4
          WHERE tb3.learning_sub_group_table_uuid = tb4.learning_sub_group_table_uuid),
          NULL
        ) AS learning_sub_group_table_uuid,
        IFNULL(
          (SELECT tb5.hr_amount FROM ${db["base"]}.tb_activity AS tb5
          WHERE tb2.subject_table_uuid = tb5.activity_table_uuid  COLLATE utf8mb4_general_ci),
          NULL
        ) AS hr_amount,
        IFNULL(
          (SELECT tb5.activity_table_uuid FROM ${db["base"]}.tb_activity AS tb5
          WHERE tb2.subject_table_uuid = tb5.activity_table_uuid  COLLATE utf8mb4_general_ci),
          NULL
        ) AS activity_table_uuid,
        IFNULL(
          (SELECT tb5.activity_name FROM ${db["base"]}.tb_activity AS tb5
          WHERE tb2.subject_table_uuid = tb5.activity_table_uuid  COLLATE utf8mb4_general_ci),
          NULL
        ) AS activity_name,
        IFNULL(
          (SELECT tb5.activity_type FROM ${db["base"]}.tb_activity AS tb5
          WHERE tb2.subject_table_uuid = tb5.activity_table_uuid  COLLATE utf8mb4_general_ci),
          NULL
        ) AS activity_type,
        IFNULL(
          (SELECT tb5.activity_code FROM ${db["base"]}.tb_activity AS tb5
          WHERE tb2.subject_table_uuid = tb5.activity_table_uuid  COLLATE utf8mb4_general_ci),
          NULL
        ) AS activity_code
        FROM ${db["base"]}.tb_student AS tb1
        LEFT JOIN ${db["base"]}.tb_score AS tb2 ON tb1.student_table_uuid = tb2.student_table_uuid COLLATE utf8mb4_general_ci
        LEFT JOIN ${db["base"]}.tb_subject AS tb3 ON tb2.subject_table_uuid = tb3.subject_table_uuid COLLATE utf8mb4_general_ci
        WHERE 1 
        ${str_year_term}
        ${str_classroom}
        ORDER BY tb2.academic_year_name ASC,
        tb2.academic_year_term ASC,
        tb3.subject_name ASC,
        tb3.subject_code ASC
                `;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true, eNum: eNum });
            }
        });
    });
};

Task.getGradeSubjectBy = function getGradeSubjectBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        var str_classroom = ""
        if (data.classroom_table_uuid) {
            str_classroom = `AND tb1.classroom_table_uuid = (${connection.escape(data.classroom_table_uuid)})`
        }
        let sql = `
            SELECT * FROM ${db["base"]}.tb_student AS tb1
            WHERE 1
            AND tb1.classroom_table_uuid = "4e5f48e3-8a06-4d0a-9e10-9f7e9271b53f"
                `+ str_classroom + `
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

Task.getGradeById = function getGradeById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
        SELECT 
        tb1.*,
        tb2.school_name
        FROM ${db["base"]}.tb_grade AS tb1
        LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid COLLATE utf8mb4_general_ci = tb2.school_table_uuid
        LEFT JOIN ${db["base"]}.tb_academic_year AS tb3 ON tb1.academic_year_table_uuid COLLATE utf8mb4_general_ci = tb3.academic_year_table_uuid
        WHERE grade_table_uuid = 
        ${connection.escape(data.grade_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertGrade = function insertGrade(data, connection) {
    return new Promise((resolve, reject) => {
        const grade_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_grade 
        (grade_table_uuid, academic_year_table_uuid, school_table_uuid, grade, is_active, 
            create_date, create_by) 
        VALUES (
            ${connection.escape(grade_table_uuid)},
            ${connection.escape(data.academic_year_table_uuid)},
            ${connection.escape(data.school_table_uuid)}, 
            ${connection.escape(data.grade)},
            true,
            now(),
            ${connection.escape(data.create_by)}
            )`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: { insertId: res.insertId }, require: true });
            }
        });
    });
};

Task.updateGradeById = function updateGradeById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_grade SET 
        academic_year_table_uuid = ${connection.escape(data.academic_year_table_uuid)},
        school_table_uuid = ${connection.escape(data.school_table_uuid)}, 
        grade = ${connection.escape(data.grade)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE grade_table_uuid = ${connection.escape(data.grade_table_uuid)}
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


Task.deleteGradeById = function deleteGradeById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_grade WHERE grade_table_uuid = ${connection.escape(data.grade_table_uuid)}`;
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

