var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next){
  try {
    req.db.query('SELECT * FROM comments;', (err, results) => {
      if (err) {
        console.error('Error fetching comments:', err);
        return res.status(500).send('Error fetching comments');
      }
      res.render('landing', { title: 'Downtown Donuts', comments: results });
    });
  } catch (error) {
    console.error('Error fetching items:', error);
    res.status(500).send('Error fetching items');
  }
});

//navigate to landing page
router.get('/landing', function(req, res){
  try {
    res.render('landing');
  } catch (error) {
    console.error('Error fetching items:', error);
    res.status(500).send('Error fetching items');
  }
});

//navigate to about us page
router.get('/about', function(req, res){
  try {
    res.render('about');
  } catch (error) {
    console.error('Error fetching items:', error);
    res.status(500).send('Error fetching items');
  }
});

//navigate to menu page
router.get('/menu', function(req, res){
  try {
    res.render('menu');
  } catch (error) {
    console.error('Error fetching items:', error);
    res.status(500).send('Error fetching items');
  }
});

//navigate to reviews page
router.get('/reviews', async function(req, res) {
  const limit = 10;
  try {
    req.db.query('SELECT * FROM comments ORDER BY stamp DESC LIMIT ?;', [limit], (err, results) => {
      if (err) {
        console.error('Error fetching comments:', err);
        return res.status(500).send('Error fetching comments');
      }
      res.render('reviews', { title: 'Downtown Donuts', comments: results });
    });

    req.db.query('SELECT COUNT(*) AS total FROM comments', (countErr, countResults) => {
      if (countErr) {
        console.error('Error counting comments', countErr);
        return res.status(500).send('Error counting comments');
      }
      res.render('reviews', {title: 'Downtown Donuts', comments: results, totalComments: countResults[0].total});
    });
  } catch (error) {
    console.error('Error fetching items:', error);
    res.status(500).send('Error fetching items');
  }
});

router.get('/api/comments', function(req, res) {

  const offset = parseInt(req.query.offset) || 0;
  const limit = 10;

  req.db.query("SELECT * FROM comments ORDER BY stamp DESC LIMIT ? OFFSET ?", [limit, offset], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({error: 'Failed to fetch comments'});
    }

    req.db.query("SELECT COUNT(*) AS total FROM comments", (countErr, countResults) => {
      if (countErr) {
        return res.status(500).json({error: 'Failed to count comments'});
      }

      res.json({comments: results, total: countResults[0].total});
    });
  });
});

router.post('/comment', function (req, res, next) {
    const { message } = req.body;
    try {
      req.db.query('INSERT INTO comments (body) VALUES (?);', [message], (err, results) => {
        if (err) {
          console.error('Error adding comment:', err);
          return res.status(500).send('Error adding comment');
        }
        console.log('Comment added successfully:', results);
        // Reload page after adding
        res.redirect('/reviews');
      });
    } catch (error) {
      console.error('Error adding comment:', error);
      res.status(500).send('Error adding comment');
    }
});

module.exports = router;