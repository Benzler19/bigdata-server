// Models/base/schedule.model.js

const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (Task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper');

// Task.getScheduleBy = function getScheduleBy(data, connection) {
//     const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
//     const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
//     return new Promise((resolve, reject) => {
//         let sql = `
//         SELECT * FROM ${db["base"]}.tb_schedule AS tb1 
//         where 1 ${mTools.getCondition(school_table_uuid)}
//         ${mTools.getCheckCondition(check_school_table_uuid)}
//         `;
//         connection.query(sql, (err, res) => {
//             if (err) {
//                 reject({ data: [], require: false, err: err });
//             } else {
//                 resolve({ data: res, require: true });
//             }
//         });
//     });
// };

Task.getScheduleBy = function getScheduleBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    const check_year_term = schoolUUIDHelper.getCheckYearTermUUID()
    return new Promise((resolve, reject) => {
        var str_school = ""
        let str_year_term = ""
        if (data.school_table_uuid) {
            str_school = `AND tb1.school_table_uuid = (${connection.escape(data.school_table_uuid)})`
        }
        if (check_year_term) {
            const academic_year = check_year_term.substring(5, 1)
            const academic_year_term = check_year_term.substring(6, 7)
            str_year_term = `AND tb4.academic_year_name = ${academic_year} AND tb4.academic_year_term = ${academic_year_term}`
        }
        let sql = `
                SELECT 
                tb1.*,
                tb2.school_name,
                tb3.classroom_name,
                tb4.academic_year_name,
                tb4.academic_year_term,
                COALESCE((SELECT COUNT(DISTINCT subject_table_uuid) FROM tb_period WHERE schedule_table_uuid = tb1.schedule_table_uuid AND subject_code != "" AND period_type = 1), NULL) AS total_subject_period,
                COALESCE((SELECT COUNT(DISTINCT subject_table_uuid) FROM tb_period WHERE schedule_table_uuid = tb1.schedule_table_uuid AND subject_code != "" AND period_type = 2), NULL) AS total_activity_period
                FROM ${db["base"]}.tb_schedule AS tb1
                LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid COLLATE utf8mb4_general_ci = tb2.school_table_uuid
                LEFT JOIN ${db["base"]}.tb_classroom AS tb3 ON tb1.classroom_table_uuid COLLATE utf8mb4_general_ci = tb3.classroom_table_uuid
                LEFT JOIN ${db["base"]}.tb_academic_year AS tb4 ON tb1.academic_year_table_uuid COLLATE utf8mb4_general_ci = tb4.academic_year_table_uuid
                WHERE 1
                `+ str_school + `
                ${str_year_term}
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

Task.getScheduleById = function getScheduleById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_schedule AS tb WHERE schedule_table_uuid = ${connection.escape(data.schedule_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertSchedule = function insertSchedule(data, connection) {
    return new Promise((resolve, reject) => {
        const schedule_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_schedule
                   (schedule_table_uuid,schedule_name, school_year, status, school_table_uuid,classroom_table_uuid,academic_year_table_uuid,schedule_term , is_active, create_date, create_by)
                   VALUES (
                              ${connection.escape(schedule_table_uuid)},
                              ${connection.escape(data.schedule_name)},
                              ${connection.escape(data.school_year)},
                              ${connection.escape(data.status)},
                              ${connection.escape(data.school_table_uuid)},
                              ${connection.escape(data.classroom_table_uuid)},
                              ${connection.escape(data.academic_year_table_uuid)},
                              ${connection.escape(data.schedule_term)},
                              true,
                              DATE_ADD(NOW(), INTERVAL 543 YEAR),
                              ${connection.escape(data.create_by)}
                          )`
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err })
            } else {
                resolve({ data: { insertId: schedule_table_uuid }, require: true })
            }
        })
    });
};

Task.updateScheduleById = function updateScheduleById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
            UPDATE ${db["base"]}.tb_schedule SET
            schedule_name = ${connection.escape(data.schedule_name)},
            school_year = ${connection.escape(data.school_year)},
            status = ${connection.escape(data.status)},
            school_table_uuid = ${connection.escape(data.school_table_uuid)},
            classroom_table_uuid = ${connection.escape(data.classroom_table_uuid)},
            academic_year_table_uuid = ${connection.escape(data.academic_year_table_uuid)},
            schedule_term = ${connection.escape(data.schedule_term)},
            update_date = now(),
            update_by = ${connection.escape(data.update_by)}
            WHERE schedule_table_uuid = ${connection.escape(data.schedule_table_uuid)}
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

Task.deleteScheduleById = function deleteScheduleById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_schedule WHERE schedule_table_uuid = ${connection.escape(data.schedule_table_uuid)}`;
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
