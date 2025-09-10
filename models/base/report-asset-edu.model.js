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

Task.getReportAssetEduBy = function getReportAssetEduBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        let str_check_year = ""
        let str_check_budget = ""
        let str_year_now = ""
        
        if (data.checkYearData && data.checkYearData != '' && data != undefined && data != "undefined") {
            str_check_year = `AND YEAR(tb1.purchase_date) IN (
            ${data.checkYearData.map((id)=> connection.escape(id))
                .join(", ")}
            )`;
        }
        if (data.yearNow && data.yearNow != '' && data != undefined && data != "undefined") {
          str_year_now = `AND YEAR(tb1.purchase_date) = (
            ${data.yearNow}
            )`;
        }
        if(data.checkBudgetData && data.checkBudgetData != '' && data != undefined && data != "undefined"){
            if(data.checkBudgetData == 1){
            }
            else if(data.checkBudgetData == 2){
                str_check_budget = `AND tb1.asset_price < 500000`;
            }
            else if(data.checkBudgetData == 3){
                str_check_budget = `AND tb1.asset_price > 500001 AND tb1.asset_price < 1000000 `;
            }
            else if(data.checkBudgetData == 4){
                str_check_budget = `AND tb1.asset_price > 1000001 AND tb1.asset_price < 5000000 `;
            }
            else if(data.checkBudgetData == 5){
                str_check_budget = `AND tb1.asset_price > 5000001 AND tb1.asset_price < 10000000 `;
            }
            else if(data.checkBudgetData == 6){
                str_check_budget = `AND tb1.asset_price > 10000001 AND tb1.asset_price < 15000000 `;
            }
            else if(data.checkBudgetData == 7){
                str_check_budget = `AND tb1.asset_price >= 15000000`;
            }
        }

        let sql =
            `   SELECT 
                YEAR(tb1.purchase_date) AS purchase_year,
                COUNT(*) AS total_sum,
                GROUP_CONCAT(tb1.asset_table_uuid) AS uuids
                FROM ${db["base"]}.tb_asset AS tb1
                WHERE 1
                AND tb1.is_edu = 1
                ` + str_year_now + `
                ` + str_check_year + `
                ` + str_check_budget + `
                GROUP BY purchase_year
                ORDER BY purchase_year ASC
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