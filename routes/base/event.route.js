// routes/base/Event.route.js

const { authJwt } = require("../../middlewares");
const { EventController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/event/getEventBy', authJwt.verifyToken, EventController.getEventBy);
    app.post('/event/getEventById', authJwt.verifyToken, EventController.getEventById);
    app.post('/event/insertEvent',  EventController.insertEvent);
    app.post('/event/updateEventById', authJwt.verifyToken, EventController.updateEventById);
    app.post('/event/deleteEventById', authJwt.verifyToken, EventController.deleteEventById);
    // ... Add more routes as needed
};
