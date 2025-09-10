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

Task.getReportCommanBudYearBy = function getReportCommanBudYearBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        var str_checkYearData = ""
        
        if (data.checkYearData && data.checkYearData != '' && data != undefined && data != "undefined") {
            str_checkYearData = `AND tb1.comman_year IN (
            ${data.checkYearData.map((id)=> connection.escape(id))
                .join(", ")}
            )`;
        }

        let sql =
            `
                SELECT
                tb1.comman_year,
                COUNT(tb1.comman_year) AS total_year,
                GROUP_CONCAT(tb1.comman_bud_year_table_uuid) AS uuids
                FROM ${db["base"]}.tb_comman_bud_year AS tb1
                WHERE 1    
                ` + str_checkYearData + `
                GROUP BY tb1.comman_year
                ORDER BY tb1.comman_year;`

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