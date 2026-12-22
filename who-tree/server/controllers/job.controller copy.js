const db = require("../models");
const Job = db.job;

exports.create = (req, res) => {
    if (!req.body.title) {
      res.status(400).send({
        message: "Name can not be empty!"
      });
      return;
    }
    const job = {
      title: req.body.title,
    };
    Job.create(job)
      .then(data => {
        res.send(data);
      })
      .catch(err => {
        res.status(500).send({
          message:
            err.message || "Some error occurred while creating the department."
        });
      });
  };