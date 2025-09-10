// models/base/school.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}

Task.getEducationBy = function getEducationBy(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
            SELECT *
            FROM ${db["base"]}.tb_education AS tb
            ORDER BY CAST(SUBSTRING_INDEX(education_no, '-', 1) AS SIGNED) ASC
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

Task.getEducationById = function getEducationById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_education AS tb WHERE education_table_uuid = 
        ${connection.escape(data.education_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertEducation = function insertEducation(data, connection) {
    return new Promise((resolve, reject) => {
        const education_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_education 
        (education_table_uuid, educational_qualification,education_no, is_active ,create_date,create_by) 
        VALUES (
            ${connection.escape(education_table_uuid)},
            ${connection.escape(data.educational_qualification)}, 
            ${connection.escape(data.education_no)}, 
            true, 
            now(),
            ${connection.escape(data.create_by)}
            )`
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: { insertId: res.insertId }, require: true });
            }
        });
    });
};

Task.updateEducationById = function updateEducationById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_education SET
        educational_qualification = ${connection.escape(data.educational_qualification)},
        education_no = ${connection.escape(data.education_no)},
        is_active = ${connection.escape(data.is_active)},
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE education_table_uuid = ${connection.escape(data.education_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.deleteEducationById = function deleteEducationById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_education WHERE education_table_uuid = ${connection.escape(data.education_table_uuid)}`;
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

