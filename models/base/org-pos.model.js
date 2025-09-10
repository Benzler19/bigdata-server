// Models/base/org_pos.model.js

const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper'); 

Task.getOrgPosBy = function getOrgPosBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        let sql = `
        SELECT * FROM ${db["base"]}.tb_org_pos AS tb1 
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

Task.getOrgPosById = function getOrgPosById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_org_pos AS tb WHERE org_pos_table_uuid = ${connection.escape(data.org_pos_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertOrgPos = function insertOrgPos(data, connection) {
    return new Promise((resolve, reject) => {
        const org_pos_table_uuid = uuidv4();
        let sql = `INSERT INTO ${db["base"]}.tb_org_pos 
        (org_pos_table_uuid, org_pos_code, org_pos_name, org_pos_parent, description, school_table_uuid, is_active, create_date, create_by) 
        VALUES (
            ${connection.escape(org_pos_table_uuid)},
            ${connection.escape(data.org_pos_code)}, 
            ${connection.escape(data.org_pos_name)},
            ${connection.escape(data.org_pos_parent)},
            ${connection.escape(data.description)},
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

Task.updateOrgPosById = function updateOrgPosById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_org_pos SET 
        org_pos_code = ${connection.escape(data.org_pos_code)}, 
        org_pos_name = ${connection.escape(data.org_pos_name)},
        org_pos_parent = ${connection.escape(data.org_pos_parent)},
        description = ${connection.escape(data.description)},
        school_table_uuid = ${connection.escape(data.school_table_uuid)},
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE org_pos_table_uuid = ${connection.escape(data.org_pos_table_uuid)}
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

Task.deleteOrgPosById = function deleteOrgPosById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_org_pos WHERE org_pos_table_uuid = ${connection.escape(data.org_pos_table_uuid)}`;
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
