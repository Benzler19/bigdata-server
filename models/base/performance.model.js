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

task.getPerformanceBy = function getPerformanceBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        let sql = `
        SELECT * FROM ${db["base"]}.tb_performance AS tb1 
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

task.getPerformanceById = function getPerformanceById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
        SELECT * FROM ${db["base"]}.tb_performance AS tb 
        WHERE performance_table_uuid = ${connection.escape(data.performance_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

task.insertPerformance = function insertPerformance(data, connection) {
    return new Promise((resolve, reject) => {
        const performance_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_performance 
        (
            performance_table_uuid, performance_name, performance_date, performance_end_date, performance_type, responsible_person, 
            file_name, file_type, description, is_active, create_date, 
            create_by
        ) 
        VALUES (
            ${connection.escape(performance_table_uuid)},
            ${connection.escape(data.performance_name)}, 
            ${connection.escape(data.performance_date)}, 
            ${connection.escape(data.performance_end_date)}, 
            ${connection.escape(data.performance_type)},
            ${connection.escape(data.responsible_person)}, 
            ${connection.escape(data.file_name)}, 
            ${connection.escape(data.file_type)}, 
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



task.updatePerformanceById = function updatePerformanceById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_performance SET 
        performance_name = ${connection.escape(data.performance_name)}, 
        performance_date = ${connection.escape(data.performance_date)}, 
        performance_end_date = ${connection.escape(data.performance_end_date)}, 
        performance_type = ${connection.escape(data.performance_type)}, 
        responsible_person = ${connection.escape(data.responsible_person)},
        file_name = ${connection.escape(data.file_name)},
        file_type = ${connection.escape(data.file_type)},
        description = ${connection.escape(data.description)},
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE performance_table_uuid = ${connection.escape(data.performance_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

task.deletePerformanceById = function deletePerformanceById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_performance WHERE performance_table_uuid = ${connection.escape(data.performance_table_uuid)}`;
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
