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

Task.getEventScheduleBy = function getEventScheduleBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        let sql = `
        SELECT *,concat(start_date , ' - ',  end_date) as day FROM ${db["base"]}.tb_event_schedule AS tb1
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

Task.getEventScheduleBySchoolGroup = function getEventScheduleBySchoolGroup(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        let sql = `
        SELECT tb1.*, concat(start_date , ' - ',  end_date) as day, tb2.school_name, tb3.school_group_name, tb3.color 
        FROM ${db["base"]}.tb_event_schedule AS tb1
        LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid = tb2.school_table_uuid COLLATE utf8mb4_general_ci
        LEFT JOIN ${db["base"]}.tb_school_group AS tb3 ON tb2.school_group_table_uuid = tb3.school_group_table_uuid COLLATE utf8mb4_general_ci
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

Task.getEventScheduleById = function getEventScheduleById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_event_schedule AS tb WHERE event_schedule_table_uuid = 
        ${connection.escape(data.event_schedule_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertEventSchedule = function insertEventSchedule(data, connection) {
    
    return new Promise((resolve, reject) => {
        const event_schedule_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_event_schedule 
        (event_schedule_table_uuid, event_schedule_name,  event_schedule_type, start_date, end_date, data_checkbox, 
              school_table_uuid,num_day,note, is_active, create_date,create_by) 
        VALUES (
            ${connection.escape(event_schedule_table_uuid)},
            ${connection.escape(data.event_schedule_name)}, 
            ${connection.escape(data.event_schedule_type)},
            ${connection.escape(data.start_date)},
            ${connection.escape(data.end_date)},
            ${connection.escape(data.data_checkbox)}, 
            ${connection.escape(data.school_table_uuid)}, 
            ${connection.escape(data.num_day)}, 
            ${connection.escape(data.note)}, 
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

Task.updateEventScheduleId = function updateEventScheduleId(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_event_schedule SET 
        event_schedule_name = ${connection.escape(data.event_schedule_name)}, 
        event_schedule_type = ${connection.escape(data.event_schedule_type)}, 
        start_date = ${connection.escape(data.start_date)}, 
        end_date = ${connection.escape(data.end_date)}, 
        data_checkbox = ${connection.escape(data.data_checkbox)},
        school_table_uuid = ${connection.escape(data.school_table_uuid)},
        update_date = now(),
        update_by = ${connection.escape(data.update_by)},
        num_day = ${connection.escape(data.num_day)},
        note = ${connection.escape(data.note)}
        WHERE event_schedule_table_uuid = ${connection.escape(data.event_schedule_table_uuid)}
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


Task.deleteEventScheduleId = function deleteEventScheduleId(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_event_schedule WHERE event_schedule_table_uuid = ${connection.escape(data.event_schedule_table_uuid)}`;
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

