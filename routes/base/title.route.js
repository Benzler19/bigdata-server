// routes/base/title.route.js

const { authJwt } = require("../../middlewares");
const { TitleController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/title/getTitleBy', authJwt.verifyToken, TitleController.getTitleBy);
    app.post('/title/getTitleById', authJwt.verifyToken, TitleController.getTitleById);
    app.post('/title/insertTitle', authJwt.verifyToken, TitleController.insertTitle);
    app.post('/title/updateTitleById', authJwt.verifyToken, TitleController.updateTitleById);
    app.post('/title/deleteTitleById', authJwt.verifyToken, TitleController.deleteTitleById);
    // ... Add more routes as needed
};
