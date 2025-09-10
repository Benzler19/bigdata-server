// models/base/year_class.model.js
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


Task.getYearClassBy = function getYearClassBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {       
        var str_school = ""
        if (data.school_table_uuid) {
            str_school = `AND tb1.school_table_uuid = ${connection.escape(data.school_table_uuid)}`
        }
        let sql = `
        SELECT 
        tb1.*,
        tb2.school_name
        FROM ${db["base"]}.tb_year_class AS tb1
        LEFT JOIN tb_school AS tb2 ON tb1.school_table_uuid = tb2.school_table_uuid
        WHERE 1 
        `+ str_school + ` 
        ${mTools.getCondition(school_table_uuid)}
        ${mTools.getCheckCondition(check_school_table_uuid)}
        ORDER BY tb1.year_class_name
        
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

Task.getYearClassById = function getYearClassById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
                SELECT 
                tb1.*,
                tb2.school_name
                FROM ${db["base"]}.tb_year_class AS tb1
                LEFT JOIN tb_school AS tb2 ON tb1.school_table_uuid = tb2.school_table_uuid
                WHERE tb1.year_class_table_uuid = ${connection.escape(data.year_class_table_uuid)}
                ORDER BY tb1.year_class_name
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

Task.insertYearClass = function insertYearClass(data, connection) {
    return new Promise((resolve, reject) => {
        const year_class_table_uuid = uuidv4();
        let sql = `INSERT INTO ${db["base"]}.tb_year_class 
        (year_class_table_uuid, year_class_name, school_table_uuid, is_active, create_date, create_by) 
        VALUES (
            ${connection.escape(year_class_table_uuid)},
            ${connection.escape(data.year_class_name)}, 
            ${connection.escape(data.school_table_uuid)}, 
            true, 
            now(),
            ${connection.escape(data.create_by)}
            )
            `;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: { insertId: res.insertId }, require: true });
            }
        });
    });
};

Task.updateYearClassById = function updateYearClassById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_year_class SET 
        year_class_name = ${connection.escape(data.year_class_name)}, 
        school_table_uuid = ${connection.escape(data.school_table_uuid)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE year_class_table_uuid = ${connection.escape(data.year_class_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.deleteYearClassById = function deleteYearClassById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_year_class WHERE year_class_table_uuid = ${connection.escape(data.year_class_table_uuid)}`;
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
