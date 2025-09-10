// models/base/school.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}

Task.getTypeOfAdmissionBy = function getTypeOfAdmissionBy(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_type_of_admission AS tb`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.getTypeOfAdmissionById = function getTypeOfAdmissionById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_type_of_admission AS tb 
        WHERE 
        type_of_admission_table_uuid = ${connection.escape(data.type_of_admission_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertTypeOfAdmission = function insertTypeOfAdmission(data, connection) {
    return new Promise((resolve, reject) => {
        const type_of_admission_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_type_of_admission 
        (type_of_admission_table_uuid, type_of_admission_table_name, count_the_hours, description, is_active, create_date, create_by) 
        VALUES (
            ${connection.escape(type_of_admission_table_uuid)},
            ${connection.escape(data.type_of_admission_table_name)}, 
            ${connection.escape(data.count_the_hours)}, 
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

Task.updateTypeOfAdmissionById = function updateTypeOfAdmissionById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_type_of_admission SET 
        type_of_admission_table_name = ${connection.escape(data.type_of_admission_table_name)}, 
        count_the_hours = ${connection.escape(data.count_the_hours)}, 
        description = ${connection.escape(data.description)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE type_of_admission_table_uuid = ${connection.escape(data.type_of_admission_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};


Task.deleteTypeOfAdmissionById = function deleteTypeOfAdmissionById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_type_of_admission WHERE type_of_admission_table_uuid = ${connection.escape(data.type_of_admission_table_uuid)}`;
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

