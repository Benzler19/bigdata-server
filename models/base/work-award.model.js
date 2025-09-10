// models/base/school.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}

Task.getWorkAwardBy = function getWorkAwardBy(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_work_award AS tb`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.getWorkAwardById = function getWorkAwardById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_work_award AS tb 
        WHERE 
        work_award_uuid = ${connection.escape(data.work_award_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertWorkAward = function insertWorkAward(data, connection) {
    return new Promise((resolve, reject) => {
        const work_award_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_work_award 
        (work_award_uuid, name, work_award, recipient_uuid, 
            award_date, is_active, create_date, create_by, school_table_uuid) 
        VALUES (
            ${connection.escape(work_award_uuid)},
            ${connection.escape(data.name)}, 
            ${connection.escape(data.work_award)}, 
            ${connection.escape(data.recipient_uuid)}, 
            ${connection.escape(data.award_date)}, 
            true,
            now(), 
            ${connection.escape(data.create_by)}, 
            ${connection.escape(data.school_table_uuid)}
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

Task.updateWorkAwardById = function updateWorkAwardById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_work_award SET 
        name = ${connection.escape(data.name)}, 
        work_award = ${connection.escape(data.work_award)}, 
        recipient_uuid = ${connection.escape(data.recipient_uuid)}, 
        award_date = now(), 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE work_award_uuid = ${connection.escape(data.work_award_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};


Task.deleteWorkAwardById = function deleteWorkAwardById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_work_award WHERE work_award_uuid = ${connection.escape(data.work_award_uuid)}`;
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

