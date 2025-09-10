// models/base/AcademicCalendar.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper'); 

const task = function (Task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}

task.getAcademicCalendarBy = function getAcademicCalendarBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    const check_academic_year_table_uuid = schoolUUIDHelper.getCheckacAdemicYearUUID();
    return new Promise((resolve, reject) => {
        let sql = `
                SELECT tb1.*,tb2.school_name,tb3.school_group_name,tb4.academic_year_name FROM ${db["base"]}.tb_academic_calendar AS tb1 
                LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid COLLATE utf8mb4_general_ci = tb2.school_table_uuid
                LEFT JOIN ${db["base"]}.tb_school_group AS tb3 ON tb2.school_group_table_uuid = tb3.school_group_table_uuid
                LEFT JOIN ${db["base"]}.tb_academic_year AS tb4 ON tb1.academic_year_table_uuid COLLATE utf8mb4_general_ci = tb4.academic_year_table_uuid
                WHERE 1 
                ${mTools.getCondition(school_table_uuid)}
                ${mTools.getCheckCondition(check_school_table_uuid)}
                ${mTools.getCheckacAdemicYear(check_academic_year_table_uuid)}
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

task.getAcademicCalendarById = function getAcademicCalendarById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
            SELECT * FROM ${db["base"]}.tb_academic_calendar AS tb1
            WHERE academic_calendar_table_uuid = ${connection.escape(data.academic_calendar_table_uuid)}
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

task.insertAcademicCalendar = function insertAcademicCalendar(data, connection) {
    return new Promise((resolve, reject) => {
        const academic_calendar_table_uuid = uuidv4();
        let sql = `INSERT INTO ${db["base"]}.tb_academic_calendar 
        (academic_calendar_table_uuid, academic_year_table_uuid, school_table_uuid, calendar_json, is_active, create_date, 
            create_by) 
        VALUES (
            ${connection.escape(academic_calendar_table_uuid)},
            ${connection.escape(data.academic_year_table_uuid)}, 
            ${connection.escape(data.school_table_uuid)}, 
            ${connection.escape(data.calendar_json)},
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

task.updateAcademicCalendarById = function updateAcademicCalendarById(data, connection) {
    
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_academic_calendar SET 
        academic_year_table_uuid = ${connection.escape(data.academic_year_table_uuid)}, 
        school_table_uuid = ${connection.escape(data.school_table_uuid)}, 
        calendar_json = ${connection.escape(data.calendar_json)}, 
        is_active = true, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE academic_calendar_table_uuid = ${connection.escape(data.academic_calendar_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

task.deleteAcademicCalendarById = function deleteAcademicCalendarById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_academic_calendar WHERE academic_calendar_table_uuid = ${connection.escape(data.academic_calendar_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

module.exports = task;
