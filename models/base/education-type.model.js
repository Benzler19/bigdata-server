// models/base/school.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}

Task.getEducationTypeBy = function getEducationTypeBy(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_education_type AS tb`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.getEducationTypeById = function getEducationTypeById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_education_type AS tb WHERE education_type_table_uuid = 
        ${connection.escape(data.education_type_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertEducationType = function insertEducationType(data, connection) {
    return new Promise((resolve, reject) => {
        const education_type_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_education_type 
        (education_type_table_uuid, education_type_name, is_active ,create_date,create_by) 
        VALUES (
            ${connection.escape(education_type_table_uuid)},
            ${connection.escape(data.education_type_name)}, 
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

Task.updateEducationTypeById = function updateEducationTypeById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_education_type SET 
        education_type_name = ${connection.escape(data.education_type_name)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE education_type_table_uuid = ${connection.escape(data.education_type_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.deleteEducationTypeById = function deleteEducationTypeById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_education_type WHERE education_type_table_uuid = ${connection.escape(data.education_type_table_uuid)}`;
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

