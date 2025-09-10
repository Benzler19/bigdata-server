// models/base/sub_class_time.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper'); 

Task.getAdminSubClassTimeBy = function getAdminSubClassTimeBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        var str_school = ""
        if(data.school_table_uuid){
            str_school =  `AND tb1.school_table_uuid = (${connection.escape(data.school_table_uuid)})`
        }
        let sql = `
                SELECT 
                tb1.*,
                tb2.school_name,
                tb3. 
                FROM ${db["base"]}.tb_sub_class_time AS tb1
                LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid COLLATE utf8mb4_general_ci = tb2.school_table_uuid
                WHERE 1
                `+str_school+`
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

Task.getSubClassTimeBy = function getSubClassTimeBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        var str_school = ""
        if(data.school_table_uuid){
            str_school =  `AND tb1.school_table_uuid = (${connection.escape(data.school_table_uuid)})`
        }
        let sql = `
                SELECT 
                tb1.*,
                tb2.school_name
                FROM ${db["base"]}.tb_sub_class_time AS tb1
                LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid COLLATE utf8mb4_general_ci = tb2.school_table_uuid
                WHERE 1
                `+str_school+`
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



Task.getSubClassTimeById = function getSubClassTimeById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_sub_class_time AS tb WHERE sub_class_time_table_uuid = 
        ${connection.escape(data.sub_class_time_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertSubClassTime = function insertSubClassTime(data, connection) {
    return new Promise((resolve, reject) => {
        const sub_class_time_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_sub_class_time 
        (sub_class_time_table_uuid, sub_class_time_name, school_table_uuid,class_room_table_uuid, academic_year_table_uuid, 
        staff_table_uuid, year_class_table_uuid, description, is_active, create_date, create_by) 
        VALUES (
            ${connection.escape(sub_class_time_table_uuid)},
            ${connection.escape(data.sub_class_time_name)}, 
            ${connection.escape(data.school_table_uuid)},
            ${connection.escape(data.class_room_table_uuid)},
            ${connection.escape(data.academic_year_table_uuid)},
            ${connection.escape(data.staff_table_uuid)},
            ${connection.escape(data.year_class_table_uuid)},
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

Task.updateSubClassTimeById = function updateSubClassTimeById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_sub_class_time SET 
        sub_class_time_name = ${connection.escape(data.sub_class_time_name)},
        school_table_uuid = ${connection.escape(data.school_table_uuid)}, 
        class_room_table_uuid = ${connection.escape(data.class_room_table_uuid)}, 
        academic_year_table_uuid = ${connection.escape(data.academic_year_table_uuid)}, 
        staff_table_uuid = ${connection.escape(data.staff_table_uuid)}, 
        year_class_table_uuid = ${connection.escape(data.year_class_table_uuid)}, 
        description = ${connection.escape(data.description)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE sub_class_time_table_uuid = ${connection.escape(data.sub_class_time_table_uuid)}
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


Task.deleteSubClassTimeById = function deleteSubClassTimeById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_sub_class_time WHERE sub_class_time_table_uuid = ${connection.escape(data.sub_class_time_table_uuid)}`;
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

