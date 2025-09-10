// routes/base/schedule.route.js

const { authJwt } = require("../../middlewares");
const { ScheduleTimeController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/schedule-time/getScheduleTimeBy', authJwt.verifyToken, ScheduleTimeController.getScheduleTimeBy);
    app.post('/schedule-time/getScheduleTimeById', authJwt.verifyToken, ScheduleTimeController.getScheduleTimeById);
    app.post('/schedule-time/insertScheduleTime', authJwt.verifyToken, ScheduleTimeController.insertScheduleTime);
    app.post('/schedule-time/updateScheduleTimeById', authJwt.verifyToken, ScheduleTimeController.updateScheduleTimeById);
    app.post('/schedule-time/deleteScheduleTimeById', authJwt.verifyToken, ScheduleTimeController.deleteScheduleTimeById);
    // ... Add more routes as needed
};
