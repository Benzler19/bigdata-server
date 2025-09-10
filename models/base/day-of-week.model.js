// models/base/school.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper'); 

Task.getDayOfWeekBy = function getDayOfWeekBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        let sql = `
        SELECT * FROM ${db["base"]}.tb_day_of_week AS tb1 
        where 1 ${mTools.getCondition(school_table_uuid)}
        ${mTools.getCheckCondition(check_school_table_uuid)}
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

Task.getDayOfWeekById = function getDayOfWeekById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_day_of_week AS tb WHERE day_of_week_table_uuid = 
        ${connection.escape(data.day_of_week_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertDayOfWeek = function insertDayOfWeek(data, connection) {
    return new Promise((resolve, reject) => {
        const day_of_week_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_day_of_week 
        (day_of_week_table_uuid, name_en, name_th, number_of_day, schedule_table_uuid, school_table_uuid, 
            is_active,create_date,create_by) 
        VALUES (
            ${connection.escape(day_of_week_table_uuid)},
            ${connection.escape(data.name_en)}, 
            ${connection.escape(data.name_th)}, 
            ${connection.escape(data.number_of_day)},
            ${connection.escape(data.schedule_table_uuid)}, 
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

Task.updateDayOfWeekById = function updateDayOfWeekById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_day_of_week SET 
        name_en = ${connection.escape(data.name_en)}, 
        name_th = ${connection.escape(data.name_th)}, 
        number_of_day = ${connection.escape(data.number_of_day)}, 
        schedule_table_uuid = ${connection.escape(data.schedule_table_uuid)}, 
        school_table_uuid = ${connection.escape(data.school_table_uuid)},
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE day_of_week_table_uuid = ${connection.escape(data.day_of_week_table_uuid)}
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


Task.deleteDayOfWeekById = function deleteDayOfWeekById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_day_of_week WHERE day_of_week_table_uuid = ${connection.escape(data.day_of_week_table_uuid)}`;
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

