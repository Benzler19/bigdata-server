// models/base/subject-trans.model.js
// update fix
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper'); 
Task.getStudentInAwardBy = function getStudentInAwardBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        let str_award = ""
        if (data.award_table_uuid != '' && data.award_table_uuid !== undefined) {
            str_award = `AND tb1.award_table_uuid = ${connection.escape(data.award_table_uuid)}`
        }
        let sql = `
                SELECT 
                tb1.*,
                tb2.first_name, 
                tb2.last_name, 
                tb2.student_code, 
                tb2.year_class_table_uuid,
                tb2.classroom_table_uuid,
                tb3.year_class_name,
                tb4.classroom_name
                FROM ${db["base"]}.tb_student_in_award AS tb1
                LEFT JOIN ${db["base"]}.tb_student AS tb2 ON tb1.student_table_uuid = tb2.student_table_uuid COLLATE utf8mb4_general_ci
                LEFT JOIN ${db["base"]}.tb_year_class AS tb3 ON tb2.year_class_table_uuid = tb3.year_class_table_uuid
                LEFT JOIN ${db["base"]}.tb_classroom AS tb4 ON tb2.classroom_table_uuid = tb4.classroom_table_uuid
                WHERE 1
                ${str_award}
                ORDER BY 
                tb3.year_class_name ASC,
                CAST(SUBSTRING_INDEX(tb4.classroom_name, '/', -1) AS SIGNED) ASC,
                tb2.student_code ASC
            ;`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.getStudentInAwardById = function getStudentInAwardById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_student_in_award AS tb WHERE student_in_award_table_uuid = 
        ${connection.escape(data.student_in_award_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertStudentInAward = function insertStudentInAward(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = ""
        data.target?.map((item) => {
            let student_in_award_table_uuid = uuidv4();
             sql += `
             INSERT INTO ${db["base"]}.tb_student_in_award 
             (
                 student_in_award_table_uuid, 
                 award_table_uuid, 
                 student_table_uuid, 
                 is_active, 
                 create_date, 
                 create_by
                 ) 
             VALUES (
                 ${connection.escape(student_in_award_table_uuid)},
                 ${connection.escape(data.award_table_uuid)}, 
                 ${connection.escape(item.student_table_uuid)}, 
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
    });
};

Task.updateStudentInAwardById = function updateStudentInAwardById(data, connection) {
    return new Promise((resolve, reject) => {
        if(data.target != ""){
            data.target?.map((item) => {
                let check_sql = `
                    SELECT * FROM ${db["base"]}.tb_student_in_award AS tb 
                    WHERE student_table_uuid = ${connection.escape(item.student_table_uuid)}
                    AND award_table_uuid = ${connection.escape(data.award_table_uuid)}
                    `;
                    connection.query(check_sql, (err, res_check) => {
                        if (err) {
                            reject({ data: [], require: false, err: err });
                        } else {
                            if(res_check == ""){
                                let student_in_award_table_uuid = uuidv4();
                                let sql = `
                                INSERT INTO ${db["base"]}.tb_student_in_award 
                                (
                                    student_in_award_table_uuid,
                                    award_table_uuid, 
                                    student_table_uuid, 
                                    update_date, 
                                    update_by
                                    ) 
                                VALUES (
                                    ${connection.escape(student_in_award_table_uuid)},
                                    ${connection.escape(data.award_table_uuid)}, 
                                    ${connection.escape(item.student_table_uuid)}, 
                                    now(),
                                    ${connection.escape(data.update_by)}
                                    );`
                                    connection.query(sql, (err, res) => {
                                        if (err) {
                                            reject({ data: [], require: false, err: err });
                                        } else {
                                            resolve({ data: res, require: true });
                                        }
                                    });
                            } else {
                                resolve({ data: [], require: true });
                            }
                        }
                    });
            })
        } else {
            resolve({ data: [], require: true });
        }
    });
};

Task.deleteStudentInAwardById = function deleteStudentInAwardById(data, connection) {
    return new Promise((resolve, reject) => {
        var str_delete_student_in_award = ""
        var str_delete_award = ""
        if (data.student_in_award_table_uuid) {
            str_delete_student_in_award = `AND student_in_award_table_uuid = '${data.student_in_award_table_uuid}'`
        }
        if(data.award_table_uuid){
            str_delete_award = `AND award_table_uuid = '${data.award_table_uuid}'`
        }
        let sql = `
                DELETE FROM ${db["base"]}.tb_student_in_award 
                WHERE 1
                `+
                str_delete_student_in_award +
                str_delete_award
                +`
                ;`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.deleteAllStudentInAwardById = function deleteAllStudentInAwardById(data, connection) {
    return new Promise((resolve, reject) => {
        if(data.deleteSource != ""){
            data.deleteSource?.map((item) => {
                let check_sql = `
                        SELECT * FROM ${db["base"]}.tb_student_in_award AS tb 
                        WHERE student_table_uuid = ${connection.escape(item.student_table_uuid)}
                        AND award_table_uuid = ${connection.escape(data.award_table_uuid)}
                    `;
                    connection.query(check_sql, (err, res_check) => {
                        if (err) {
                            reject({ data: [], require: false, err: err });
                        } else {
                            if(res_check != ""){
                                let sql = `
                                    DELETE FROM ${db["base"]}.tb_student_in_award 
                                    WHERE student_in_award_table_uuid = '${res_check[0].student_in_award_table_uuid}'
                                ;`
                                    connection.query(sql, (err, res) => {
                                        if (err) {
                                            reject({ data: [], require: false, err: err });
                                        } else {
                                            resolve({ data: res, require: true });
                                        }
                                    });
                            } else {
                                resolve({ data: [], require: true });
                            }
                        }
                    });
            })
        } else {
            resolve({ data: [], require: true });
        }
    });
};

module.exports = Task;
