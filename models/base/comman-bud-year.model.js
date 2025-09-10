const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');

const Task = function (Task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools")
const schoolUUIDHelper = require("../../shared/tools/schoolUUIDHelper")
Task.getCommanBudYearBy = function getCommanBudYearBy(data, connection) {
    return new Promise((resolve, reject) => {
        var str_uuids = ""
        if(data.uuids){
            str_uuids = `AND tb1.comman_bud_year_table_uuid IN (${data.uuids
              .map((id) => connection.escape(id))
              .join(", ")})`
          }
        const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
        let sql = `
                SELECT 
                *
                FROM ${db["base"]}.tb_comman_bud_year tb1
                WHERE 1  `+ str_uuids + `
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

Task.getCommanBudYearById = function getCommanBudYearById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
                SELECT 
                *
                FROM ${db["base"]}.tb_comman_bud_year tb1
                WHERE comman_bud_year_table_uuid = ${connection.escape(data.comman_bud_year_table_uuid)}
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

Task.insertCommanBudYear = function insertCommanBudYear(data, connection) {
    return new Promise((resolve, reject) => {
        const comman_bud_year_table_uuid = uuidv4();
        let sql = `
            INSERT INTO ${db["base"]}.tb_comman_bud_year 
            (
                comman_bud_year_table_uuid, comman_bud_year_name, file_name, file_type, comman_year, 
                is_active, create_date, create_by
            ) 
            VALUES (
                ${connection.escape(comman_bud_year_table_uuid)},
                ${connection.escape(data.comman_bud_year_name)}, 
                ${connection.escape(data.file_name)},
                ${connection.escape(data.file_type)},
                ${connection.escape(data.comman_year)},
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

Task.updateCommanBudYearById = function updateCommanBudYearById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
            UPDATE ${db["base"]}.tb_comman_bud_year SET 
            comman_bud_year_name = ${connection.escape(data.comman_bud_year_name)}, 
            file_name = ${connection.escape(data.file_name)},
            file_type = ${connection.escape(data.file_type)},
            comman_year = ${connection.escape(data.comman_year)},
            update_date = now(), 
            update_by = ${connection.escape(data.update_by)}
            WHERE comman_bud_year_table_uuid = ${connection.escape(data.comman_bud_year_table_uuid)}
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

Task.deleteCommanBudYearById = function deleteCommanBudYearById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_comman_bud_year WHERE comman_bud_year_table_uuid = ${connection.escape(data.comman_bud_year_table_uuid)}`;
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
