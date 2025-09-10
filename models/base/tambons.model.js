// models/base/school.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}

Task.getTambonsBy = function getTambonsBy(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
        SELECT * FROM ${db["base"]}.tb_tambons AS tb1
        ORDER BY tb1.name_th ASC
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

Task.getTambonsById = function getTambonsById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
        SELECT * FROM ${db["base"]}.tb_tambons AS tb1
        WHERE id = ${connection.escape(data.id)}
        ORDER BY tb1.name_th ASC 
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

Task.getTambonsByIdAmphures = function getTambonsByIdAmphures(data, connection) {
    
    return new Promise((resolve, reject) => {
        let sql = `
        SELECT * FROM ${db["base"]}.tb_tambons AS tb1
        WHERE amphure_id = ${connection.escape(data.amphure_id)}
        ORDER BY tb1.name_th ASC 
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

Task.insertTambons = function insertTambons(data, connection) {
    return new Promise((resolve, reject) => {
        const Tambons_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_tambons 
        (id, zip_code, name_th, name_en, 
            amphure_id, created_at) 
        VALUES (
            ${connection.escape(data.id)},
            ${connection.escape(data.zip_code)}, 
            ${connection.escape(data.name_th)}, 
            ${connection.escape(data.name_en)}, 
            ${connection.escape(data.amphure_id)}, 
            now()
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

Task.updateTambonsById = function updateTambonsById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_tambons SET 
        id = ${connection.escape(data.id)}, 
        zip_code = ${connection.escape(data.zip_code)}, 
        name_th = ${connection.escape(data.name_th)}, 
        name_en = ${connection.escape(data.name_en)}, 
        amphure_id = ${connection.escape(data.amphure_id)}, 
        created_at = ${connection.escape(data.created_at)}, 
        updated_at = now()
        WHERE id = ${connection.escape(data.id)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};


Task.deleteTambonsById = function deleteTambonsById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_tambons WHERE id = ${connection.escape(data.id)}`;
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

