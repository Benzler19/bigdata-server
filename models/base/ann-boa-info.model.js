// models/base/school.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}

Task.getAnnBoaInfoBy = function getAnnBoaInfoBy(data, connection) {
    return new Promise((resolve, reject) => {
        var str_announce_of_bec_table_uuid = ""
        if (data.announce_of_bec_table_uuid){
            str_announce_of_bec_table_uuid = `AND announce_of_bec_table_uuid = "${data.announce_of_bec_table_uuid}"`
        }
        let sql = `SELECT * FROM ${db["base"]}.tb_ann_boa_info AS tb
        WHERE 1 `+str_announce_of_bec_table_uuid+` order by runno asc`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.getAnnBoaInfoById = function getAnnBoaInfoById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_ann_boa_info AS tb WHERE ann_boa_info_table_uuid = 
        ${connection.escape(data.ann_boa_info_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertAnnBoaInfo = function insertAnnBoaInfo(data, connection) {
    return new Promise((resolve, reject) => {
        const ann_boa_info_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_ann_boa_info 
        (
            ann_boa_info_table_uuid,
            runno,
            name,
            position,
            role,
            description,
            announce_of_bec_table_uuid,
            is_active,
            create_date,
            create_by
        ) 
        VALUES (
            ${connection.escape(ann_boa_info_table_uuid)},
            ${connection.escape(data.runno)}, 
            ${connection.escape(data.name)}, 
            ${connection.escape(data.position)},
            ${connection.escape(data.role)}, 
            ${connection.escape(data.description)}, 
            ${connection.escape(data.announce_of_bec_table_uuid)},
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

Task.updateAnnBoaInfoById = function updateAnnBoaInfoById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_ann_boa_info SET 
        runno = ${connection.escape(data.runno)}, 
        name = ${connection.escape(data.name)}, 
        position = ${connection.escape(data.position)}, 
        role = ${connection.escape(data.role)}, 
        description = ${connection.escape(data.description)},
        announce_of_bec_table_uuid = ${connection.escape(data.announce_of_bec_table_uuid)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE ann_boa_info_table_uuid = ${connection.escape(data.ann_boa_info_table_uuid)}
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

Task.deleteAnnBoaInfoById = function deleteAnnBoaInfoById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_ann_boa_info WHERE ann_boa_info_table_uuid = ${connection.escape(data.ann_boa_info_table_uuid)}`;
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

