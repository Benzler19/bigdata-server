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

Task.getReportLearningResBy = function getReportLearningResBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        let str_check_school = ""
        let str_check_school_group = ""
        
        if (data.school_table && data.school_table != '' && data != undefined && data != "undefined") {
            str_check_school = `AND tb1.school_table_uuid IN (
            ${data.school_table.map((id)=> connection.escape(id))
                .join(", ")}
            )`;
        }

        if (data.school_group && data.school_group != '' && data != undefined && data != "undefined") {
            str_check_school_group = `AND tb3.school_group_table_uuid IN (
            ${data.school_group.map((id)=> connection.escape(id))
                .join(", ")}
            )`;
        }

        let sql =
            `   SELECT 
                tb1.school_table_uuid,
                tb2.school_name,
                tb3.school_group_name,
                tb3.school_group_table_uuid,
                COUNT(tb1.school_table_uuid) AS total_sum,
                GROUP_CONCAT(tb1.school_table_uuid) AS uuids
                FROM ${db["base"]}.tb_learning_res AS tb1
                LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid = tb2.school_table_uuid
                LEFT JOIN ${db["base"]}.tb_school_group AS tb3 ON tb2.school_group_table_uuid = tb3.school_group_table_uuid
                WHERE 1
                ${mTools.getCondition(school_table_uuid)}
                ${mTools.getCheckCondition(check_school_table_uuid)}
                ` + str_check_school + `
                ` + str_check_school_group + `
                GROUP BY tb1.school_table_uuid
                ORDER BY tb3.school_group_name ASC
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