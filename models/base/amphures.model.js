// models/base/school.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}

Task.getAmphuresBy = function getAmphuresBy(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
            SELECT * FROM ${db["base"]}.tb_amphures AS tb1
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

Task.getAmphuresById = function getAmphuresById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
            SELECT * FROM ${db["base"]}.tb_amphures AS tb1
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

Task.getAmphuresByProvinceId = function getAmphuresByProvinceId(data, connection) {
   
    return new Promise((resolve, reject) => {
        let sql = `
        SELECT * FROM ${db["base"]}.tb_amphures AS tb1
        WHERE province_id = ${connection.escape(data.province_id)}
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

Task.insertAmphures = function insertAmphures(data, connection) {
    return new Promise((resolve, reject) => {
        const Amphures_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_amphures 
        (id, name_th, name_en, province_id, 
            created_at, create_date ) 
        VALUES (
            ${connection.escape(data.id)},
            ${connection.escape(data.name_th)}, 
            ${connection.escape(data.name_en)}, 
            ${connection.escape(data.province_id)},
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

Task.updateAmphuresById = function updateAmphuresById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_amphures SET 
        id = ${connection.escape(data.id)}, 
        name_th = ${connection.escape(data.name_th)}, 
        name_en = ${connection.escape(data.name_en)}, 
        province_id = ${connection.escape(data.province_id)}, 
        created_at = ${connection.escape(data.created_at)}, 
        updated_at = now()`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};


Task.deleteAmphuresById = function deleteAmphuresById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_amphures WHERE id = ${connection.escape(data.id)}`;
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

