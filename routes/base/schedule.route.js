// routes/base/schedule.route.js

const { authJwt } = require("../../middlewares");
const { ScheduleController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/schedule/getScheduleBy', authJwt.verifyToken, ScheduleController.getScheduleBy);
    app.post('/schedule/getScheduleById', authJwt.verifyToken, ScheduleController.getScheduleById);
    app.post('/schedule/insertSchedule', authJwt.verifyToken, ScheduleController.insertSchedule);
    app.post('/schedule/updateScheduleById', authJwt.verifyToken, ScheduleController.updateScheduleById);
    app.post('/schedule/deleteScheduleById', authJwt.verifyToken, ScheduleController.deleteScheduleById);
    // ... Add more routes as needed
};
