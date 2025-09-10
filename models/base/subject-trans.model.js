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
Task.getSubjectTransBy = function getSubjectTransBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        let str_curriculum = ""
        if (data.curriculum_table_uuid != '' && data.curriculum_table_uuid !== undefined) {
            str_curriculum = `AND tb1.curriculum_table_uuid = ${connection.escape(data.curriculum_table_uuid)}`
        }
        let sql = `
                SELECT 
                tb1.*,
                tb2.subject_code, tb2.subject_name, tb2.credit, tb2.year_class_table_uuid
                FROM ${db["base"]}.tb_subject_trans AS tb1
                LEFT JOIN ${db["base"]}.tb_subject AS tb2 ON tb1.subject_table_uuid = tb2.subject_table_uuid
                WHERE 1
                ${str_curriculum}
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

Task.getSubjectTransById = function getSubjectTransById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_subject_trans AS tb WHERE subject_trans_table_uuid = 
        ${connection.escape(data.subject_trans_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertSubjectTrans = function insertSubjectTrans(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = ""
        data.target?.map((item) => {
            let subject_trans_table_uuid = uuidv4();
             sql += `
             INSERT INTO ${db["base"]}.tb_subject_trans 
             (
                 subject_trans_table_uuid, 
                 curriculum_table_uuid, 
                 subject_table_uuid, 
                 is_active, 
                 create_date, 
                 create_by
                 ) 
             VALUES (
                 ${connection.escape(subject_trans_table_uuid)},
                 ${connection.escape(data.curriculum_table_uuid)}, 
                 ${connection.escape(item.subject_table_uuid)}, 
                 true,
                 now(),
                 ${connection.escape(item.create_by)}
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

Task.updateSubjectTransById = function updateSubjectTransById(data, connection) {
    return new Promise((resolve, reject) => {
        if(data.target != ""){
            data.target?.map((item) => {
                let check_sql = `
                    SELECT * FROM ${db["base"]}.tb_subject_trans AS tb 
                    WHERE subject_table_uuid = ${connection.escape(item.subject_table_uuid)}
                    AND curriculum_table_uuid = ${connection.escape(data.curriculum_table_uuid)}
                    `;
                    connection.query(check_sql, (err, res_check) => {
                        if (err) {
                            reject({ data: [], require: false, err: err });
                        } else {
                            if(res_check == ""){
                                let subject_trans_table_uuid = uuidv4();
                                let sql = `
                                INSERT INTO ${db["base"]}.tb_subject_trans 
                                (
                                    subject_trans_table_uuid,
                                    curriculum_table_uuid, 
                                    subject_table_uuid, 
                                    is_active, 
                                    create_date, 
                                    create_by,
                                    update_date, 
                                    update_by
                                    ) 
                                VALUES (
                                    ${connection.escape(subject_trans_table_uuid)},
                                    ${connection.escape(data.curriculum_table_uuid)}, 
                                    ${connection.escape(item.subject_table_uuid)}, 
                                    true,
                                    now(),
                                    ${connection.escape(data.update_by)},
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

Task.deleteSubjectTransById = function deleteSubjectTransById(data, connection) {
    return new Promise((resolve, reject) => {
        var str_delete_subject_trans = ""
        var str_delete_curriculum = ""
        if (data.subject_trans_table_uuid) {
            str_delete_subject_trans = `AND subject_trans_table_uuid = '${data.subject_trans_table_uuid}'`
        }
        if(data.curriculum_table_uuid){
            str_delete_curriculum = `AND curriculum_table_uuid = '${data.curriculum_table_uuid}'`
        }
        let sql = `
                DELETE FROM ${db["base"]}.tb_subject_trans 
                WHERE 1
                `+
                str_delete_subject_trans+
                str_delete_curriculum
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

Task.deleteAllSubjectTransById = function deleteAllSubjectTransById(data, connection) {
    return new Promise((resolve, reject) => {
        if(data.deleteSource != ""){
            data.deleteSource?.map((item) => {
                let check_sql = `
                        SELECT * FROM ${db["base"]}.tb_subject_trans AS tb 
                        WHERE subject_table_uuid = ${connection.escape(item.subject_table_uuid)}
                        AND curriculum_table_uuid = ${connection.escape(data.curriculum_table_uuid)}
                    `;
                    connection.query(check_sql, (err, res_check) => {
                        if (err) {
                            reject({ data: [], require: false, err: err });
                        } else {
                            if(res_check != ""){
                                let sql = `
                                    DELETE FROM ${db["base"]}.tb_subject_trans 
                                    WHERE subject_trans_table_uuid = '${res_check[0].subject_trans_table_uuid}'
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
