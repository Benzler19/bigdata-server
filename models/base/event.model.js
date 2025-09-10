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

Task.getEventBy = function getEventBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        var str_uuids = ""
        if (data.uuids) {
            str_uuids = `AND tb1.event_table_uuid IN (${data.uuids
                .map((id) => connection.escape(id))
                .join(", ")})`
          }
        let sql = `
        SELECT 
        tb1.*,
        tb2.school_name,
        tb3.school_group_name
        FROM ${db["base"]}.tb_event AS tb1 
        LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid = tb2.school_table_uuid
        LEFT JOIN ${db["base"]}.tb_school_group AS tb3 ON tb2.school_group_table_uuid = tb3.school_group_table_uuid
        where 1 
        `+
        str_uuids 
        +` 
        ${mTools.getCondition(school_table_uuid)}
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

Task.getEventById = function getEventById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_event AS tb WHERE event_table_uuid = 
        ${connection.escape(data.event_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertEvent = function insertEvent(data, connection) {
    return new Promise((resolve, reject) => {
        const event_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_event 
        (event_table_uuid, event_name, event_code, event_type, start_date, end_date, responsible, 
            location, school_table_uuid, is_active, create_date, create_by) 
        VALUES (
            ${connection.escape(event_table_uuid)},
            ${connection.escape(data.event_name)}, 
            ${connection.escape(data.event_code)}, 
            ${connection.escape(data.event_type)},
            ${connection.escape(data.start_date)},
            ${connection.escape(data.end_date)},
            ${connection.escape(data.responsible)}, 
            ${connection.escape(data.location)},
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

Task.updateEventById = function updateEventById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_event SET 
        event_name = ${connection.escape(data.event_name)}, 
        event_code = ${connection.escape(data.event_code)}, 
        event_type = ${connection.escape(data.event_type)}, 
        start_date = ${connection.escape(data.start_date)}, 
        end_date = ${connection.escape(data.end_date)}, 
        responsible = ${connection.escape(data.responsible)},
        location = ${connection.escape(data.location)}, 
        school_table_uuid = ${connection.escape(data.school_table_uuid)},
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE event_table_uuid = ${connection.escape(data.event_table_uuid)}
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


Task.deleteEventById = function deleteEventById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_event WHERE event_table_uuid = ${connection.escape(data.event_table_uuid)}`;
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

