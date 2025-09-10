// models/base/position.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');

const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper');
Task.getPositionBy = function getPositionBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        let sql = `
        SELECT 
                tb1.*,
                tb2.school_name
                FROM ${db["base"]}.tb_position AS tb1
                LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid COLLATE utf8mb4_general_ci = tb2.school_table_uuid
                WHERE 1
        ${mTools.getCondition(school_table_uuid)}
        ${mTools.getCheckCondition(check_school_table_uuid)}
        ORDER BY position_code asc`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.getPositionById = function getPositionById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_position AS tb WHERE position_table_uuid = ${connection.escape(data.position_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertPosition = function insertPosition(data, connection) {
    return new Promise((resolve, reject) => {
        const position_table_uuid = uuidv4();
        let sql = `INSERT INTO ${db["base"]}.tb_position 
        (position_table_uuid, position_code, position_name, staff_table_uuid, department_table_uuid, description, school_table_uuid, create_date, create_by, update_date, update_by) 
        VALUES (
            ${connection.escape(position_table_uuid)},
            ${connection.escape(data.position_code)}, 
            ${connection.escape(data.position_name)}, 
            ${connection.escape(data.staff_table_uuid)}, 
            ${connection.escape(data.department_table_uuid)}, 
            ${connection.escape(data.description)}, 
            ${connection.escape(data.school_table_uuid)}, 
            now(),
            ${connection.escape(data.create_by)},
            now(),
            ${connection.escape(data.update_by)})`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: { insertId: res.insertId }, require: true });
            }
        });
    });
};

Task.updatePositionById = function updatePositionById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_position SET 
        position_code = ${connection.escape(data.position_code)}, 
        position_name = ${connection.escape(data.position_name)}, 
        staff_table_uuid = ${connection.escape(data.staff_table_uuid)}, 
        department_table_uuid = ${connection.escape(data.department_table_uuid)}, 
        description = ${connection.escape(data.description)}, 
        school_table_uuid = ${connection.escape(data.school_table_uuid)}, 
        is_active = true, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE position_table_uuid = ${connection.escape(data.position_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.deletePositionById = function deletePositionById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_position WHERE position_table_uuid = ${connection.escape(data.position_table_uuid)}`;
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
