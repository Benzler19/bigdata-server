const { authJwt } = require("../../middlewares");
const { upload } = require('../../middlewares/upload-file')
const fs = require('fs');

module.exports = function (app) {
//อัปโหลดไฟล์
  app.post("/upload/insertUpload", authJwt.verifyToken, upload, function (req, res) {
    res.json({ require: true })
  });

  app.post("/upload/getUpload/:name", authJwt.verifyToken, function (req, res) {
    const name = req.params.name;
    const filePath = './uploads/' + name
    // res.set('Content-Type', type);
    fs.readFile(filePath, (err, data) => {
      if (err){
        res.json({ require: false });
      } else {
        res.send(data);
      }
    });
  });

  app.post("/upload/deleteUpload/:name", authJwt.verifyToken, function (req, res) {
    const name = req.params.name;
    const filePath = './uploads/' + name
    // res.set('Content-Type', type);
    fs.unlink(filePath, (err, data) => {
      if (err){
        res.json({ require: false });
      } else {
        res.send(data);
      }
    });
  });

};

