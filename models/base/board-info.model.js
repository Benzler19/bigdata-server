// models/base/activity.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');

const task = function (Task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}

task.getBoardInfoBy = function getBoardInfoBy(data, connection) {
    return new Promise((resolve, reject) => {
        var str_aca_cen_basic_table_uuid = ""
        if (data.aca_cen_basic_table_uuid){
            str_aca_cen_basic_table_uuid = `AND aca_cen_basic_table_uuid = "${data.aca_cen_basic_table_uuid}"`
        }
        let sql = `SELECT * FROM ${db["base"]}.tb_board_info AS tb 
        WHERE 1 `+str_aca_cen_basic_table_uuid+` order by runno asc`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

task.getBoardInfoById = function getBoardInfoById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_board_info AS tb WHERE board_info_table_uuid =
                                                                       ${connection.escape(data.board_info_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

task.insertBoardInfo = function insertBoardInfo(data, connection) {
    return new Promise((resolve, reject) => {
        const board_info_table_uuid = uuidv4();
        let sql = `INSERT INTO ${db["base"]}.tb_board_info 
            (
            board_info_table_uuid, runno, name, position, role, 
            aca_cen_basic_table_uuid, description, is_active, create_date, create_by
            ) 
        VALUES (
            ${connection.escape(board_info_table_uuid)},
            ${connection.escape(data.runno)}, 
            ${connection.escape(data.name)}, 
            ${connection.escape(data.position)},
            ${connection.escape(data.role)},
            ${connection.escape(data.aca_cen_basic_table_uuid)},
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

task.updateBoardInfoById = function updateBoardInfoById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_board_info SET 
        runno = ${connection.escape(data.runno)}, 
        name = ${connection.escape(data.name)}, 
        position = ${connection.escape(data.position)}, 
        role = ${connection.escape(data.role)}, 
        aca_cen_basic_table_uuid = ${connection.escape(data.aca_cen_basic_table_uuid)}, 
        description = ${connection.escape(data.description)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE board_info_table_uuid = ${connection.escape(data.board_info_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

task.deleteBoardInfoById = function deleteBoardInfoById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_board_info WHERE board_info_table_uuid = ${connection.escape(data.board_info_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

module.exports = task;
