// routes/base/AcaCenBasic.route.js

const { authJwt } = require("../../middlewares");
const { AcademicCalendarController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/academic-calendar/getAcademicCalendarBy', AcademicCalendarController.getAcademicCalendarBy);
    app.post('/academic-calendar/getAcademicCalendarById', AcademicCalendarController.getAcademicCalendarById);
    app.post('/academic-calendar/insertAcademicCalendar',  AcademicCalendarController.insertAcademicCalendar);
    app.post('/academic-calendar/updateAcademicCalendarById',  AcademicCalendarController.updateAcademicCalendarById);
    app.post('/academic-calendar/deleteAcademicCalendarById',  AcademicCalendarController.deleteAcademicCalendarById);
    // ... Add more routes as needed
};
