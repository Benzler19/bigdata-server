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

Task.getReportCurriculumBy = function getReportCurriculumBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        let str_check_school = ""
        let str_check_school_group = ""
        let str_check_year = ""
        let str_year_now = ""
        let ste_program = ""
        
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
        if (data.yearNow && data.yearNow != '' && data != undefined && data != "undefined") {
          str_year_now = `AND tb1.curriculum_year = (
            ${data.yearNow}
            )`;
        }
        if (data.checkYearData && data.checkYearData != '' && data != undefined && data != "undefined") {
            str_check_year = `AND tb1.curriculum_year IN (
            ${data.checkYearData.map((id)=> connection.escape(id))
                .join(", ")}
            )`;
        }
        if (data.program && data.program != '' && data != undefined && data != "undefined") {
            ste_program = `AND tb1.program IN (
            ${data.program.map((id)=> connection.escape(id))
                .join(", ")}
            )`;
        }

        let sql =
            `   
                SELECT
                tb1.school_table_uuid,
                tb2.school_name,
                tb3.school_group_name,
                COUNT(tb1.school_table_uuid) AS total_sum,
                GROUP_CONCAT(tb1.curriculum_table_uuid) AS uuids
                FROM ${db["base"]}.tb_curriculum AS tb1
                LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid = tb2.school_table_uuid
                LEFT JOIN ${db["base"]}.tb_school_group AS tb3 ON tb2.school_group_table_uuid = tb3.school_group_table_uuid
                WHERE 1
                ` + str_check_school + `
                ` + str_check_school_group + `
                ` + str_check_year + `
                ` + str_year_now + `
                ` + ste_program + `
                ${mTools.getCondition(school_table_uuid)}
                ${mTools.getCheckCondition(check_school_table_uuid)}
                GROUP BY tb1.school_table_uuid
                ORDER BY tb3.school_group_name ASC , tb2.school_name ASC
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

Task.getReportCurriculumAllBy = function getReportCurriculumAllBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
   
        let sql =
            `   
                SELECT

                SUM(CASE WHEN tb1.curriculum_table_uuid  THEN 1 ELSE 0 END) AS total,
                GROUP_CONCAT(CASE WHEN tb1.curriculum_table_uuid  THEN tb1.curriculum_table_uuid ELSE NULL END ) AS  uuids
          
                FROM ${db["base"]}.tb_curriculum AS tb1
                LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid = tb2.school_table_uuid
                LEFT JOIN ${db["base"]}.tb_school_group AS tb3 ON tb2.school_group_table_uuid = tb3.school_group_table_uuid
                WHERE 1
  
                ${mTools.getCondition(school_table_uuid)}
                ${mTools.getCheckCondition(check_school_table_uuid)}
                
            ;`
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    })
}

module.exports = Task