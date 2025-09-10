// models/base/school.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
Task.getReligionBy = function getReligionBy(data, connection) {
    return new Promise((resolve, reject) => {
        var str_id = ""
        if(data.id){
            str_id = `AND tb1.religion_table_id IN (${data.id
              .map((id) => connection.escape(id))
              .join(", ")})`
          }
        let sql = `
                SELECT 
                *
                FROM ${db["base"]}.tb_religion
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

Task.getReligionById = function getReligionById(data, connection) {
    return new Promise((resolve, reject) => {

        let sql = `
                SELECT *
                FROM ${db["base"]}.tb_religion
                WHERE religion_table_id = ${connection.escape(data.religion_table_id)}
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

Task.insertReligion = function insertReligion(data, connection) {
    return new Promise((resolve, reject) => {
        const religion_table_id = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_religion 
        (
            religion_table_id,
            religion_name,
            religion_amout
        ) 
        VALUES (
            ${connection.escape(religion_table_id)},
            ${connection.escape(data.religion_name)},
            ${connection.escape(data.religion_amout)}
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

Task.updateReligionById = function updateReligionById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_religion SET 
        religion_name = ${connection.escape(data.religion_name)},
        religion_amout = ${connection.escape(data.religion_amout)}
        WHERE religion_table_id = ${connection.escape(data.religion_table_id)}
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


Task.deleteReligionById = function deleteReligionById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_religion WHERE religion_table_id = ${connection.escape(data.religion_table_id)}`;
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

