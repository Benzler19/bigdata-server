// models/base/school.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper'); 
Task.getGpaBy = function getGpaBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        var str_school = ""
        var str_uuids = ""
        if(data.school_table_uuid){
            str_school =  `AND tb1.school_table_uuid = (${connection.escape(data.school_table_uuid)})`
        }
        if(data.uuids){
            str_uuids = `AND tb1.gpa_table_uuid IN (${data.uuids
              .map((id) => connection.escape(id))
              .join(", ")})`
          }
        let sql = `
                SELECT 
                tb1.*,
                tb2.school_name,
                tb3.academic_year_name,
                tb3.academic_year_term
                FROM ${db["base"]}.tb_gpa AS tb1
                LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid COLLATE utf8mb4_general_ci = tb2.school_table_uuid
                LEFT JOIN ${db["base"]}.tb_academic_year AS tb3 ON tb1.academic_year_table_uuid COLLATE utf8mb4_general_ci = tb3.academic_year_table_uuid
                WHERE 1
                `+str_school+`
                `+ str_uuids + `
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

Task.getGpaById = function getGpaById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
        SELECT 
        tb1.*,
        tb2.school_name
        FROM ${db["base"]}.tb_gpa AS tb1
        LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid COLLATE utf8mb4_general_ci = tb2.school_table_uuid
        LEFT JOIN ${db["base"]}.tb_academic_year AS tb3 ON tb1.academic_year_table_uuid COLLATE utf8mb4_general_ci = tb3.academic_year_table_uuid
        WHERE gpa_table_uuid = 
        ${connection.escape(data.gpa_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertGpa = function insertGpa(data, connection) {
    return new Promise((resolve, reject) => {
        const gpa_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_gpa 
        (gpa_table_uuid, academic_year_table_uuid, school_table_uuid, gpa, is_active, 
            create_date, create_by) 
        VALUES (
            ${connection.escape(gpa_table_uuid)},
            ${connection.escape(data.academic_year_table_uuid)},
            ${connection.escape(data.school_table_uuid)}, 
            ${connection.escape(data.gpa)},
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

Task.updateGpaById = function updateGpaById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_gpa SET 
        academic_year_table_uuid = ${connection.escape(data.academic_year_table_uuid)},
        school_table_uuid = ${connection.escape(data.school_table_uuid)}, 
        gpa = ${connection.escape(data.gpa)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE gpa_table_uuid = ${connection.escape(data.gpa_table_uuid)}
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


Task.deleteGpaById = function deleteGpaById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_gpa WHERE gpa_table_uuid = ${connection.escape(data.gpa_table_uuid)}`;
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

