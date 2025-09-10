// models/base/title.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const eNum = require("../../enum/enum")

const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}


Task.getTitleBy = function getTitleBy(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
        SELECT * 
        FROM ${db["base"]}.tb_title AS tb
        ORDER BY CHAR_LENGTH(title)
        `
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true, eNum: eNum });
            }
        });
    });
};

Task.getTitleById = function getTitleById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_title AS tb WHERE title_table_uuid = 
        ${connection.escape(data.title_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true, eNum: eNum });
            }
        });
    });
};

Task.insertTitle = function insertTitle(data, connection) {
    return new Promise((resolve, reject) => {
        const title_table_uuid = uuidv4();
        let sql = `INSERT INTO ${db["base"]}.tb_title 
        (title_table_uuid, title, description, is_active, create_date, create_by, update_date, update_by) 
        VALUES (
            ${connection.escape(title_table_uuid)},
            ${connection.escape(data.title)}, 
            ${connection.escape(data.description)}, 
            true, 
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

Task.updateTitleById = function updateTitleById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_title SET 
        title = ${connection.escape(data.title)}, 
        description = ${connection.escape(data.description)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE title_table_uuid = ${connection.escape(data.title_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.deleteTitleById = function deleteTitleById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_title WHERE title_table_uuid = ${connection.escape(data.title_table_uuid)}`;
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
