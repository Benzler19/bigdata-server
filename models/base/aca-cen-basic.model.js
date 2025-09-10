// models/base/school.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}

Task.getAcaCenBasicBy = function getAcaCenBasicBy(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_aca_cen_basic AS tb order by runno asc`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.getAcaCenBasicById = function getAcaCenBasicById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_aca_cen_basic AS tb WHERE aca_cen_basic_table_uuid = 
        ${connection.escape(data.aca_cen_basic_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertAcaCenBasic = function insertAcaCenBasic(data, connection) {
    return new Promise((resolve, reject) => {
        const aca_cen_basic_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_aca_cen_basic 
        (
            aca_cen_basic_table_uuid,
            runno,
            name,
            location,
            budget,
            since,
            description,
            is_active,
            create_date,
            create_by
        ) 
        VALUES (
            ${connection.escape(aca_cen_basic_table_uuid)},
            ${connection.escape(data.runno)}, 
            ${connection.escape(data.name)}, 
            ${connection.escape(data.location)},
            ${connection.escape(data.budget)}, 
            ${connection.escape(data.since)}, 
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

Task.updateAcaCenBasicById = function updateAcaCenBasicById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_aca_cen_basic SET 
        runno = ${connection.escape(data.runno)}, 
        name = ${connection.escape(data.name)}, 
        location = ${connection.escape(data.location)}, 
        budget = ${connection.escape(data.budget)}, 
        since = ${connection.escape(data.since)}, 
        description = ${connection.escape(data.description)},
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE aca_cen_basic_table_uuid = ${connection.escape(data.aca_cen_basic_table_uuid)}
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


Task.deleteAcaCenBasicById = function deleteAcaCenBasicById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_aca_cen_basic WHERE aca_cen_basic_table_uuid = ${connection.escape(data.aca_cen_basic_table_uuid)}`;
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

