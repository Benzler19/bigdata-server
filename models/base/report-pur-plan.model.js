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

Task.getReportPurPlanBy = function getReportPurPlanBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        let str_check_school = ""
        let str_check_school_group = ""
        let str_check_year = ""
        let str_check_budget = ""
        let str_year_now = ""
        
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
        if (data.checkYearData && data.checkYearData != '' && data != undefined && data != "undefined") {
            str_check_year = `AND tb1.fiscal_year IN (
            ${data.checkYearData.map((id)=> connection.escape(id))
                .join(", ")}
            )`;
        }
        if (data.yearNow && data.yearNow != '' && data != undefined && data != "undefined") {
          str_year_now = `AND tb1.fiscal_year = (
            ${data.yearNow}
            )`;
        }
        if(data.checkBudgetData && data.checkBudgetData != '' && data != undefined && data != "undefined"){
            if(data.checkBudgetData == 1){
            }
            else if(data.checkBudgetData == 2){
                str_check_budget = `AND tb1.budget < 500000`;
            }
            else if(data.checkBudgetData == 3){
                str_check_budget = `AND tb1.budget > 500001 AND tb1.budget < 1000000 `;
            }
            else if(data.checkBudgetData == 4){
                str_check_budget = `AND tb1.budget > 1000001 AND tb1.budget < 5000000 `;
            }
            else if(data.checkBudgetData == 5){
                str_check_budget = `AND tb1.budget > 5000001 AND tb1.budget < 10000000 `;
            }
            else if(data.checkBudgetData == 6){
                str_check_budget = `AND tb1.budget > 10000001 AND tb1.budget < 15000000 `;
            }
            else if(data.checkBudgetData == 7){
                str_check_budget = `AND tb1.budget >= 15000000`;
            }
        }

        let sql =
            `   SELECT 
                tb1.school_table_uuid,
                tb2.school_name,
                tb3.school_group_name,
                tb3.school_group_table_uuid,
                COUNT(tb1.school_table_uuid) AS total_sum,
                GROUP_CONCAT(tb1.pur_plan_table_uuid) AS uuids
                FROM ${db["base"]}.tb_pur_plan AS tb1
                LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid = tb2.school_table_uuid
                LEFT JOIN ${db["base"]}.tb_school_group AS tb3 ON tb2.school_group_table_uuid = tb3.school_group_table_uuid
                WHERE 1
                ` + str_check_school + `
                ` + str_check_school_group + `
                ` + str_year_now + `
                ` + str_check_year + `
                ` + str_check_budget + `
                ${mTools.getCondition(school_table_uuid)}
                ${mTools.getCheckCondition(check_school_table_uuid)}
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