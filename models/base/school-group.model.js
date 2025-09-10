// models/base/activity.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');

const task = function (Task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper'); 

task.getSchoolGroupBy = function getSchoolGroupBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_school_group AS tb1 order by school_group_name`;
        
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

task.getSchoolGroupById = function getSchoolGroupById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_school_group AS tb WHERE school_group_table_uuid =
                                                                       ${connection.escape(data.school_group_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

task.insertSchoolGroup = function insertSchoolGroup(data, connection) {
    return new Promise((resolve, reject) => {
        const school_group_table_uuid = uuidv4();
        let sql = `INSERT INTO ${db["base"]}.tb_school_group 
        (school_group_table_uuid, runno, school_group_name, description, is_active, create_date, 
            create_by) 
        VALUES (
            ${connection.escape(school_group_table_uuid)},
            ${connection.escape(data.runno)}, 
            ${connection.escape(data.school_group_name)}, 
            ${connection.escape(data.description)},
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

task.updateSchoolGroupById = function updateSchoolGroupById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
            UPDATE ${db["base"]}.tb_school_group SET 
            runno = ${connection.escape(data.runno)}, 
            school_group_name = ${connection.escape(data.school_group_name)}, 
            description = ${connection.escape(data.description)}, 
            update_date = now(),
            update_by = ${connection.escape(data.update_by)}
            WHERE school_group_table_uuid = ${connection.escape(data.school_group_table_uuid)}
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

task.deleteSchoolGroupById = function deleteSchoolGroupById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_school_group WHERE school_group_table_uuid = ${connection.escape(data.school_group_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

task.getSchoolGroupBySchool = function getSchoolGroupBySchool(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        let sql = `SELECT tb0.* FROM ${db["base"]}.tb_school_group AS tb0 
        LEFT JOIN ${db["base"]}.tb_school as tb1 ON(tb0.school_group_table_uuid = tb1.school_group_table_uuid) 
        WHERE 1 
        ${mTools.getCondition(school_table_uuid)}
        ${mTools.getCheckCondition(check_school_table_uuid)}
        GROUP BY tb0.school_group_table_uuid 
        order by school_group_name `;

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
