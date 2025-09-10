// models/base/year_class.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const eNum = require("../../enum/enum")

const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}


Task.getRegaliaBy = function getRegaliaBy(data, connection) {
    return new Promise((resolve, reject) => {
        let str_staff = ""
        if (data.staff_table_uuid) {
            str_staff = `AND tb1.staff_table_uuid = ${connection.escape(data.staff_table_uuid)}`
          }
        let sql = `
        SELECT 
        tb1.*
        FROM ${db["base"]}.tb_regalia AS tb1
        WHERE 1 
        `+ str_staff + ` 
        `;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true, eNum: eNum });
            }
        });
    });
};

Task.insertRegalia = function insertRegalia(data, connection) {
    return new Promise((resolve, reject) => {
        if(data.inputFields != ""){
            let sql = ""
            data.inputFields?.map((item) => {
                let regalia_table_uuid = uuidv4();
                sql += `
                INSERT INTO ${db["base"]}.tb_regalia
                (
                    regalia_table_uuid, 
                    regalia_name, 
                    staff_table_uuid, 
                    is_active, 
                    create_date, 
                    create_by
                ) 
                VALUES (
                    ${connection.escape(regalia_table_uuid)},
                    ${connection.escape(item.regalia_name)}, 
                    ${connection.escape(data.staff_table_uuid)}, 
                    true,
                    now(),
                    ${connection.escape(data.create_by)}
                    );`
            })
            connection.query(sql, (err, res) => {
                if (err) {
                    reject({ data: [], require: false, err: err });
                } else {
                    resolve({ data: { insertId: res.insertId }, require: true });
                }
            });
        } else {
            resolve({ data: [], require: true });
        }
    });
};

Task.deleteRegaliaById = function deleteRegaliaById(data, connection) {
    return new Promise((resolve, reject) => {        
        let str_school = ""
        let str_regalia = ""
        if (data.staff_table_uuid) {
            str_school = ` staff_table_uuid = ${connection.escape(data.staff_table_uuid)}`
        }
        if (data.regalia_table_uuid) {
            str_regalia = `AND regalia_table_uuid = ${connection.escape(data.regalia_table_uuid)}`
        }
        let sql = `
            DELETE FROM ${db["base"]}.tb_regalia
            WHERE ${str_school} 
            `+ str_regalia + ` 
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

module.exports = Task;
