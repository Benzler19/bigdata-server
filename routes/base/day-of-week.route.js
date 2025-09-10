// routes/base/DayOfWeek.route.js

const { authJwt } = require("../../middlewares");
const { DayOfWeekController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/day-of-week/getDayOfWeekBy', authJwt.verifyToken, DayOfWeekController.getDayOfWeekBy);
    app.post('/day-of-week/getDayOfWeekById', authJwt.verifyToken, DayOfWeekController.getDayOfWeekById);
    app.post('/day-of-week/insertDayOfWeek', authJwt.verifyToken, DayOfWeekController.insertDayOfWeek);
    app.post('/day-of-week/updateDayOfWeekById', authJwt.verifyToken, DayOfWeekController.updateDayOfWeekById);
    app.post('/day-of-week/deleteDayOfWeekById', authJwt.verifyToken, DayOfWeekController.deleteDayOfWeekById);
    // ... Add more routes as needed
};
