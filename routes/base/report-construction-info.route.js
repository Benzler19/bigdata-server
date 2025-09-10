// routes/base/PurPlan.route.js

const { authJwt } = require("../../middlewares")
const { ReportConstructionInfoController } = require("../../controllers")

module.exports = function (app) {
  // Define your routes here, mapping URL paths to controller functions

  app.post(
    "/report-construction-info/getReportConstructionInfoBy",
    ReportConstructionInfoController.getReportConstructionInfoBy
  )
  app.post(
    "/report-construction-info/getReportConstructionInfoYear",
    ReportConstructionInfoController.getReportConstructionInfoYear
  )

  // ... Add more routes as needed
}
