// models/base/activity.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper'); 

const task = function (Task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}

task.getActivityBy = function getActivityBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    const check_academic_year_table_uuid = schoolUUIDHelper.getCheckacAdemicYearUUID();
    return new Promise((resolve, reject) => {
        let search_code = ''
        let str_year_class = ""
        let condition = ''
        if (data.year_class_table_uuid != "" && data.year_class_table_uuid !== undefined) {
            str_year_class += `AND tb1.activity_level = ${connection.escape(data.year_class_table_uuid)}`
          }
        if (data.search_code != "" && data.search_code !== undefined) {
            search_code += `AND tb1.activity_code LIKE '${data.search_code}%'`
          }
        if (data.code_in != "" && data.code_in !== undefined) {
            condition += `AND tb1.activity_table_uuid IN (${connection.escape(data.code_in)})`
        }
        let sql = `
                SELECT tb1.* ,tb2.year_class_name
                FROM ${db["base"]}.tb_activity AS tb1 
                INNER JOIN tb_year_class as tb2 on tb1.activity_level = tb2.year_class_table_uuid
                WHERE 1 
                ${search_code}
                ${str_year_class}
                ${condition}
                ${mTools.getCondition(school_table_uuid)}
                ${mTools.getCheckCondition(check_school_table_uuid)}
                ${mTools.getCheckacAdemicYear(check_academic_year_table_uuid)}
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

task.getActivityById = function getActivityById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
            SELECT * FROM ${db["base"]}.tb_activity AS tb1
            WHERE activity_table_uuid = ${connection.escape(data.activity_table_uuid)}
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

task.insertActivity = function insertActivity(data, connection) {
    return new Promise((resolve, reject) => {
        const activity_table_uuid = uuidv4();
        let sql = `INSERT INTO ${db["base"]}.tb_activity 
        (activity_table_uuid, activity_name, activity_type, school_table_uuid, is_active, create_date, 
            create_by,  academic_year_table_uuid, activity_level, hr_amount, activity_code, year_class_table_uuid) 
        VALUES (
            ${connection.escape(activity_table_uuid)},
            ${connection.escape(data.activity_name)}, 
            ${connection.escape(data.activity_type)}, 
            ${connection.escape(data.school_table_uuid)},
            true,
            now(),
            ${connection.escape(data.create_by)},
            ${connection.escape(data.academic_year_table_uuid)},
            ${connection.escape(data.activity_level)},
            ${connection.escape(data.hr_amount)},
            ${connection.escape(data.activity_code)},
            ${connection.escape(data.year_class_table_uuid)}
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

task.updateActivityById = function updateActivityById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_activity SET 
        activity_name = ${connection.escape(data.activity_name)}, 
        activity_type = ${connection.escape(data.activity_type)}, 
        school_table_uuid = ${connection.escape(data.school_table_uuid)}, 
        is_active = true, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)},
        academic_year_table_uuid = ${connection.escape(data.academic_year_table_uuid)},
        activity_level = ${connection.escape(data.activity_level)},
        hr_amount = ${connection.escape(data.hr_amount)},
        activity_code = ${connection.escape(data.activity_code)},
        year_class_table_uuid = ${connection.escape(data.year_class_table_uuid)}
        WHERE activity_table_uuid = ${connection.escape(data.activity_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

task.deleteActivityById = function deleteActivityById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_activity WHERE activity_table_uuid = ${connection.escape(data.activity_table_uuid)}`;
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
