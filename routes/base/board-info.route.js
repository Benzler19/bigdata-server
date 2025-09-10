// routes/base/Activity.route.js

const { authJwt } = require("../../middlewares");
const { BoardInfoController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/board-info/getBoardInfoBy',authJwt.verifyToken, BoardInfoController.getBoardInfoBy);
    app.post('/board-info/getBoardInfoById', authJwt.verifyToken, BoardInfoController.getBoardInfoById);
    app.post('/board-info/insertBoardInfo',authJwt.verifyToken, BoardInfoController.insertBoardInfo);
    app.post('/board-info/updateBoardInfoById',authJwt.verifyToken, BoardInfoController.updateBoardInfoById);
    app.post('/board-info/deleteBoardInfoById',authJwt.verifyToken, BoardInfoController.deleteBoardInfoById);
    // ... Add more routes as needed
};