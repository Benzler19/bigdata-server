// models/base/school.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}

Task.getBehaviorBy = function getBehaviorBy(data, connection) {
    return new Promise((resolve, reject) => {
        var str_behavior = ""
        if(data.desirable_characteristics_table_uuid){
            str_behavior = `AND tb.desirable_characteristics_table_uuid = (${connection.escape(data.desirable_characteristics_table_uuid)})`
        }
        let sql = `SELECT * FROM ${db["base"]}.tb_behavior AS tb WHERE 1
        `+ str_behavior + ``;
        connection.query(sql, (err, res) => {
            
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.getBehaviorById = function getBehaviorById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_behavior AS tb WHERE behavior_table_uuid = 
        ${connection.escape(data.behavior_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertBehavior = function insertBehavior(data, connection) {
    return new Promise((resolve, reject) => {
        const behavior_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_behavior 
        (behavior_table_uuid, behavior_name,desirable_characteristics_table_uuid, credit, full_score, 
            school_table_uuid, is_active, create_date, create_by ) 
        VALUES (
            ${connection.escape(behavior_table_uuid)},
            ${connection.escape(data.behavior_name)},
            ${connection.escape(data.desirable_characteristics_table_uuid)},
            ${connection.escape(data.credit)},
            ${connection.escape(data.full_score)},
            ${connection.escape(data.school_table_uuid)},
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

Task.updateBehaviorById = function updateBehaviorById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_behavior SET 
        behavior_name = ${connection.escape(data.behavior_name)}, 
        credit = ${connection.escape(data.credit)},
        full_score = ${connection.escape(data.full_score)}, 
        school_table_uuid = ${connection.escape(data.school_table_uuid)},
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE behavior_table_uuid = ${connection.escape(data.behavior_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};


Task.deleteBehaviorById = function deleteBehaviorById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_behavior WHERE behavior_table_uuid COLLATE utf8mb4_general_ci = ${connection.escape(data.behavior_table_uuid)}`;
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

