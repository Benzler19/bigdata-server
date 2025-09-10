// models/base/school.model.js
const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper');

Task.getReportThacherPowerRateBy = function getReportThacherPowerRateBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        let str_check_school = ""
        let str_check_power = ""
        
        if (data.school_table && data.school_table != '' && data != undefined && data != "undefined") {
            str_check_school = `AND tb1.school_table_uuid IN (
            ${data.school_table.map((id)=> connection.escape(id))
                .join(", ")}
            )`;
        }

        if (data.check_power && data.check_power != '' && data != undefined && data != "undefined") {
            if(data.check_power == 1){
                str_check_power = `
                    HAVING total_power <= -1
                `;
            } else if (data.check_power == 2) {
                str_check_power = `
                    HAVING total_power >= 1
                `;
            }
        } else {
            str_check_power = `
                HAVING total_power <= -1 OR total_power >= 1
            `;
        }

        let sql =
            `   
                SELECT 
                tb1.school_table_uuid,
                tb3.school_name,
                IFNULL(
                    (SELECT COUNT(tb4.student_table_uuid) 
                    FROM ${db["base"]}.tb_student tb4 
                    LEFT JOIN ${db["base"]}.tb_school AS tb5 ON tb4.school_table_uuid = tb5.school_table_uuid
                    WHERE tb5.school_table_uuid = tb1.school_table_uuid
                    ), 0) AS total_sum_student,
                COUNT(tb1.staff_table_uuid) AS total_sum_staff,
                IFNULL(
                    (
                        (
                            (SELECT COUNT(tb4.student_table_uuid) 
                            FROM ${db["base"]}.tb_student tb4 
                            LEFT JOIN ${db["base"]}.tb_school AS tb5 ON tb4.school_table_uuid = tb5.school_table_uuid
                            WHERE tb5.school_table_uuid = tb1.school_table_uuid
                            ) / 25
                        ) / COUNT(tb1.staff_table_uuid) - 1
                    ) * COUNT(tb1.staff_table_uuid)
                    , 0) AS total_power
                FROM ${db["base"]}.tb_staff AS tb1
                LEFT JOIN ${db["base"]}.tb_position AS tb2 ON tb1.position_first = tb2.position_table_uuid OR tb1.position_second = tb2.position_table_uuid
                LEFT JOIN ${db["base"]}.tb_school AS tb3 ON tb1.school_table_uuid = tb3.school_table_uuid
                WHERE tb2.position_name LIKE ('%ครู%')
                ` + str_check_school + `
                ${mTools.getCondition(school_table_uuid)}
                ${mTools.getCheckCondition(check_school_table_uuid)}
                GROUP BY tb1.school_table_uuid, tb3.school_name
                ` + str_check_power + `
                ORDER BY tb3.school_name ASC
            ;`
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err })
            } else {
                resolve({ data: res, require: true })
            }
        })
    })
}

module.exports = Task