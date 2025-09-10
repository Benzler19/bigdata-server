// models/base/school.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
Task.getInsigniaBy = function getInsigniaBy(data, connection) {
    return new Promise((resolve, reject) => {
        var str_id = ""
        if(data.uuid){
            str_id = `AND tb1.insignia_table_uuid IN (${data.uuid
              .map((id) => connection.escape(id))
              .join(", ")})`
          }
        let sql = `
                SELECT 
                *
                FROM ${db["base"]}.tb_insignia
                where 1 
                `+ str_id + `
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

Task.getInsigniaById = function getInsigniaById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
                SELECT *
                FROM ${db["base"]}.tb_insignia
                WHERE insignia_table_uuid = ${connection.escape(data.insignia_table_uuid)}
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

Task.insertInsignia = function insertInsignia(data, connection) {
    return new Promise((resolve, reject) => {
        const insignia_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_insignia 
        (
            insignia_table_uuid,
            insignia_name
        ) 
        VALUES (
            ${connection.escape(insignia_table_uuid)},
            ${connection.escape(data.insignia_name)}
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

Task.updateInsigniaById = function updateInsigniaById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_insignia SET 
        insignia_name = ${connection.escape(data.insignia_name)}
        WHERE insignia_table_uuid = ${connection.escape(data.insignia_table_uuid)}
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


Task.deleteInsigniaById = function deleteInsigniaById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_insignia WHERE insignia_table_uuid = ${connection.escape(data.insignia_table_uuid)}`;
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

