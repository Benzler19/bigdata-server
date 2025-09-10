// models/base/activity.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');

const task = function (Task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper'); 

task.getReportPerformanceBy = function getReportPerformanceBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        let str_checkYearData = ""
        let str_checkMonthData = ""
        let str_checkTypeData = ""
        if (data.checkTypeData && data.checkTypeData != '' && data != undefined && data != "undefined") {
            str_checkTypeData = `AND tb1.performance_type IN (
                ${data.checkTypeData.map((id)=> connection.escape(id))
                    .join(", ")}
                )`;
        }
        if (data.checkMonthData && data.checkMonthData != '' && data != undefined && data != "undefined") {
            str_checkMonthData = `AND tb1.performance_date LIKE ('%-${data.checkMonthData}-%')`;
        }
        if (data.checkYearData && data.checkYearData != '' && data != undefined && data != "undefined") {
            str_checkYearData = `AND tb1.performance_date LIKE ('${data.checkYearData}-%')`;
        }
        
        let sql = `
            SELECT * FROM ${db["base"]}.tb_performance AS tb1
            WHERE 1 
            ` + str_checkYearData + `
            ` + str_checkMonthData + `
            ` + str_checkTypeData + `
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

module.exports = task;
