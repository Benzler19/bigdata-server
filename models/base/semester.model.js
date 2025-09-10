const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');

const Task = function (Task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper'); 

Task.getSemesterBy = function getSemesterBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        let sql = `
        SELECT * FROM ${db["base"]}.tb_semester AS tb1 
        where 1 ${mTools.getCondition(school_table_uuid)}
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

Task.getSemesterById = function getSemesterById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_semester AS tb WHERE semester_table_uuid = ${connection.escape(data.semester_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertSemester = function insertSemester(data, connection) {
    return new Promise((resolve, reject) => {
        const semester_table_uuid = uuidv4();
        let sql = `INSERT INTO ${db["base"]}.tb_semester
                   (semester_table_uuid, semester_name, start_date, end_date, status, academic_year_table_uuid, school_table_uuid, is_active, create_date, create_by) VALUES (
                              ${connection.escape(semester_table_uuid)},
                              ${connection.escape(data.semester_name)},
                              ${connection.escape(data.start_date)},
                              ${connection.escape(data.end_date)},
                              ${connection.escape(data.status)},
                              ${connection.escape(data.academic_year_table_uuid)},
                              ${connection.escape(data.school_table_uuid)},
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

Task.updateSemesterById = function updateSemesterById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
            UPDATE ${db["base"]}.tb_semester SET
            semester_name = ${connection.escape(data.semester_name)},
            start_date = ${connection.escape(data.start_date)},
            end_date = ${connection.escape(data.end_date)},
            status = ${connection.escape(data.status)},
            academic_year_table_uuid = ${connection.escape(data.academic_year_table_uuid)},
            school_table_uuid = ${connection.escape(data.school_table_uuid)},
            update_date = now(),
            update_by = ${connection.escape(data.update_by)}                                                                                
            WHERE semester_table_uuid = ${connection.escape(data.semester_table_uuid)}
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

Task.deleteSemesterById = function deleteSemesterById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_semester WHERE semester_table_uuid = ${connection.escape(data.semester_table_uuid)}`;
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
