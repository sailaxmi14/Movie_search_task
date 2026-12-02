var express = require('express');
const movie = require('../Modals/Movies');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

router.get('/hello',(req,res)=>{
  res.send("Hello World");
})

router.post('/add',(req,res)=>{
  var m1=req.body;
  
  movie.create(m1)
  .then(()=>res.json({"status":"Movie Added Successfully."}))
  .catch((err)=>console.log(err))
})

router.get("/view",(req,res)=>{
  movie.find({})
  .then((data)=>res.json(data))
  .catch((err)=>console.log(err))
})

router.get("/movie",(req,res)=>{
  const {search}=req.query;
  movie.find({
    $or:[
      {
        MovieName:{$regex:search,$options:"i"}
      },
      {
        Date:{$regex:search,$options:"i"}
      },
      {
        Location:{$regex:search,$options:"i"}
      },
      {
        CastCrew:{$regex:search,$options:"i"}
      }
    ]
  })
  .then((data)=>res.json(data))
  .catch((err)=>console.log(err))
})

module.exports = router;