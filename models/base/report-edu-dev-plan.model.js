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

Task.getReportEduDevPlanBy = function getReportEduDevPlanBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        let str_checkYearData = ""
        let str_checkTypeData = ""
        if (data.checkYearData && data.checkYearData != '' && data != undefined && data != "undefined") {
            str_checkYearData = `AND tb1.edu_dev_plan_year IN (
            ${data.checkYearData.map((id)=> connection.escape(id))
                .join(", ")}
            )`;
        }
        if (data.checkTypeData && data.checkTypeData != '' && data != undefined && data != "undefined") {
            str_checkTypeData = `AND tb1.plan_type IN (
            ${data.checkTypeData.map((id)=> connection.escape(id))
                .join(", ")}
            )`;
        }

        let sql =
            `   
                SELECT 
                tb1.edu_dev_plan_year,
                COUNT(tb1.edu_dev_plan_year) AS total_year,
                GROUP_CONCAT(tb1.edu_dev_plan_table_uuid) AS uuids
                FROM ${db["base"]}.tb_edu_dev_plan tb1
                WHERE 1  
                ` + str_checkYearData + `
                ` + str_checkTypeData + `
                GROUP BY tb1.edu_dev_plan_year
                ORDER BY tb1.edu_dev_plan_year ASC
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