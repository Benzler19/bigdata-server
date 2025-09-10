// models/base/class_time.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper');

Task.getAdminClassTimeBy = function getAdminClassTimeBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        var str_staff_status = ""
        var str_staff_contract = ""
        if (data.staff_status) {
            str_staff_status = `AND tb1.staff_status IN (${connection.escape(data.staff_status)})`
        }
        if (data.staff_contract) {
            str_staff_contract = `AND tb1.staff_contract LIKE ('%${data.staff_contract}%')`
        }
        let sql = `
                    SELECT 
                    tb1.*, 
                    tb2.position_name, 
                    tb3.school_name,
                    tb4.base64,
                    IFNULL((SELECT title FROM ${db["base"]}.tb_title WHERE tb_title.title_table_uuid = tb1.title_table_uuid),null) as title_name
                    FROM ${db["base"]}.tb_staff AS tb1
                    LEFT JOIN ${db["base"]}.tb_position AS tb2 ON tb1.position_first = tb2.position_table_uuid
                    LEFT JOIN ${db["base"]}.tb_school AS tb3 ON tb1.school_table_uuid = tb3.school_table_uuid
                    LEFT JOIN ${db["base"]}.tb_attachment AS tb4 ON tb1.staff_table_uuid = tb4.ref_id
                    WHERE 1
                    AND (tb2.position_name NOT LIKE '%ภารโรง%' 
                    AND tb2.position_name NOT LIKE '%แม่บ้าน%' 
                    AND tb2.position_name NOT LIKE '%นักการภารโรง%'
                    AND tb2.position_name NOT LIKE '%เจ้าหน้าที่การเงิน%'
                    AND tb2.position_name NOT LIKE '%ผู้ช่วยเจ้าหน้าที่ธุรการ%'
                    AND tb2.position_name NOT LIKE '%เจ้าหน้าที่ธุรการ%'
                    AND tb2.position_name NOT LIKE '%เจ้าหน้าที่ทั่วไป%'
                    AND tb2.position_name NOT LIKE '%ผู้ช่วยเจ้าหน้าที่เงินและบัญชี%'
                    AND tb2.position_name NOT LIKE '%คนสวน%'
                    AND tb2.position_name NOT LIKE '%พนักงานขับรถยนต์%')
                    `+ str_staff_status + `
                    `+ str_staff_contract + `
                    ${mTools.getCondition(school_table_uuid)}
                    ${mTools.getCheckCondition(check_school_table_uuid)}
            `
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.getClassTimeBy = function getClassTimeBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        var str_school = ""
        if (data.school_table_uuid) {
            str_school = `AND tb1.school_table_uuid = (${connection.escape(data.school_table_uuid)})`
        }
        let sql = `
                SELECT 
                tb1.*,
                tb2.school_name,
                tb3.* 
                FROM ${db["base"]}.tb_class_time AS tb1
                LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid COLLATE utf8mb4_general_ci = tb2.school_table_uuid
                LEFT JOIN ${db["base"]}.tb_staff AS tb3 ON tb1.staff_table_uuid COLLATE utf8mb4_general_ci = tb3.staff_table_uuid
                WHERE 1
                `+ str_school + `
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

Task.getClassTimeById = function getClassTimeById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_class_time AS tb WHERE class_time_table_uuid = 
        ${connection.escape(data.class_time_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertClassTime = function insertClassTime(data, connection) {
    return new Promise((resolve, reject) => {
        const class_time_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_class_time 
        (class_time_table_uuid, school_table_uuid,  staff_table_uuid, is_active, create_date, create_by) 
        VALUES (
            ${connection.escape(class_time_table_uuid)},
            ${connection.escape(data.school_table_uuid)},
            ${connection.escape(data.staff_table_uuid)},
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

Task.updateClassTimeById = function updateClassTimeById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_class_time SET 
        school_table_uuid = ${connection.escape(data.school_table_uuid)}, 
        staff_table_uuid = ${connection.escape(data.staff_table_uuid)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE class_time_table_uuid = ${connection.escape(data.class_time_table_uuid)}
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


Task.deleteClassTimeById = function deleteClassTimeById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_class_time WHERE class_time_table_uuid = ${connection.escape(data.class_time_table_uuid)}`;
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

