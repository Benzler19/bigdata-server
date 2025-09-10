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

Task.getReportStudentNeedHelpBy = function getReportStudentNeedHelpBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        let str_check_school = ""
        let str_check_school_group = ""
        let str_check_parent_income = ""
        let str_check_relationship_parent = ""
        let str_check_student_status = ""
        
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

        if (data.check_parent_income && data.check_parent_income != '' && data != undefined && data != "undefined") {
            str_check_parent_income = `AND tb1.student_parent_income = ( 
                ${data.check_parent_income}
            )`;
        }

        if (data.check_relationship_parent && data.check_relationship_parent != '' && data != undefined && data != "undefined") {
            str_check_relationship_parent = `AND tb1.relationship_parent = (
            ${data.check_relationship_parent}
            )`;
        }

        if (data.check_student_status && data.check_student_status != '' && data != undefined && data != "undefined") {
            str_check_student_status = `AND tb1.finance_status = (
            ${data.check_student_status}
            )`;
        } else {
            str_check_student_status = `AND tb1.finance_status IN (1,3)`;
        }

        let sql =
            `   
                SELECT
                tb2.school_name,
                tb3.school_group_name,
                COUNT(tb1.school_table_uuid) AS total_student,
                GROUP_CONCAT(tb1.student_table_uuid) AS uuids
                FROM ${db["base"]}.tb_student AS tb1
                LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid = tb2.school_table_uuid
                LEFT JOIN ${db["base"]}.tb_school_group AS tb3 ON tb2.school_group_table_uuid = tb3.school_group_table_uuid
                WHERE 1
                ${mTools.getCondition(school_table_uuid)}
                ${mTools.getCheckCondition(check_school_table_uuid)}
                ` + str_check_school + `
                ` + str_check_school_group + `
                ` + str_check_parent_income + `
                ` + str_check_relationship_parent + `
                ` + str_check_student_status + `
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