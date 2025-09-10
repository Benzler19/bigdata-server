// routes/base/Event.route.js

const { authJwt } = require("../../middlewares");
const { EventScheduleController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/event-schedule/getEventScheduleBy', EventScheduleController.getEventScheduleBy);
    app.post('/event-schedule/getEventScheduleBySchoolGroup', EventScheduleController.getEventScheduleBySchoolGroup);
    app.post('/event-schedule/getEventScheduleById',  EventScheduleController.getEventScheduleById);
    app.post('/event-schedule/insertEventSchedule',  EventScheduleController.insertEventSchedule);
    app.post('/event-schedule/updateEventScheduleId', EventScheduleController.updateEventScheduleId);
    app.post('/event-schedule/deleteEventScheduleId',  EventScheduleController.deleteEventScheduleId);
    // ... Add more routes as needed
};
