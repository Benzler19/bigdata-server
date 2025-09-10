const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (Task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper'); 

Task.getAcademicYearBy = function getAcademicYearBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        var str_school = ""
        if(data.school_table_uuid){
            str_school =  `AND tb1.school_table_uuid = (${connection.escape(data.school_table_uuid)})`
        }
        let sql = `
                SELECT 
                tb1.*,
                tb2.school_name
                FROM ${db["base"]}.tb_academic_year AS tb1
                LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid COLLATE utf8mb4_general_ci = tb2.school_table_uuid
                WHERE 1
                `+str_school+`
                ${mTools.getCondition(school_table_uuid)}
                ${mTools.getCheckCondition(check_school_table_uuid)}
                ORDER BY tb1.academic_year_name DESC, tb1.academic_year_term DESC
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

Task.getAcademicYearById = function getAcademicYearById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
        SELECT * FROM ${db["base"]}.tb_academic_year AS tb1 
        WHERE academic_year_table_uuid = ${connection.escape(data.academic_year_table_uuid)}
        
        ORDER BY tb1.academic_year_name DESC, tb1.academic_year_term ASC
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

Task.insertAcademicYear = function insertAcademicYear(data, connection) {
    return new Promise((resolve, reject) => {
        const academic_year_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_academic_year 
        (academic_year_table_uuid, academic_year_name,academic_year_term, start_date, end_date, description, status, school_table_uuid, is_active, create_date, create_by) 
        VALUES (
            ${connection.escape(academic_year_table_uuid)},
            ${connection.escape(data.academic_year_name)}, 
            ${connection.escape(data.academic_year_term)}, 
            ${connection.escape(data.start_date)},
            ${connection.escape(data.end_date)},
            ${connection.escape(data.description)},
            ${connection.escape(data.status)},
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

Task.updateAcademicYearById = function updateAcademicYearById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_academic_year SET 
        academic_year_name = ${connection.escape(data.academic_year_name)}, 
        academic_year_term = ${connection.escape(data.academic_year_term)}, 
        start_date = ${connection.escape(data.start_date)},
        end_date = ${connection.escape(data.end_date)},
        description = ${connection.escape(data.description)},
        status = ${connection.escape(data.status)},
        school_table_uuid = ${connection.escape(data.school_table_uuid)},
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE academic_year_table_uuid = ${connection.escape(data.academic_year_table_uuid)}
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

Task.deleteAcademicYearById = function deleteAcademicYearById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_academic_year WHERE academic_year_table_uuid = ${connection.escape(data.academic_year_table_uuid)}`;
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
