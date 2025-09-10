const { ScoreModel,TitleScoreModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getScoreById = async (data, connection) =>{
  try {
    let title_score = await TitleScoreModel.getTitleScoreById(data,connection)
    if (title_score && title_score.data && title_score.data.length > 0) {
        data.title_score_table_uuid = title_score.data[0].title_score_table_uuid;
        let score = await ScoreModel.getScoreById(data, connection);
        title_score.data[0] = {
          ...title_score.data[0],
          score,
        }
        return title_score;
      }
    }catch (error) {
      throw error;
    }
}
Task.updateScoreById = (data, connection) =>ScoreModel.updateScoreById(data, connection)
Task.insertScore = (data, connection) =>ScoreModel.insertScore(data, connection)
Task.deleteScoreById = (data, connection) =>ScoreModel.deleteScoreById(data, connection)

// activity
Task.getScoreActivityBy = (data, connection) =>ScoreModel.getScoreActivityBy(data, connection)
Task.insertScoreActivity = (data, connection) =>ScoreModel.insertScoreActivity(data, connection)
Task.updateScoreActivityById = (data, connection) =>ScoreModel.updateScoreActivityById(data, connection)
module.exports = Task
