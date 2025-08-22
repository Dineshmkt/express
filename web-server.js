const  express=require("express")
const app =express()
const path=require("path")
const PORT = process.env.PORT || 3500;
const logEvents = require("./MiddleWare/logEvents.js");
const cors=require("cors")

app.use((req,res,next)=>{
    logEvents(`${req.method}\t${req.headers.orgin}\t${req.url}`,'reqLog.txt')
   console.log(`${req.method}${req.path}`)
   next()
})
app.use(cors())
app.use('/subdir',require('./Routes/root'))
app.use('/',require('./Routes/subdir'))
app.use('/employees',require('./Routes/api/employees'))
app.use(express.urlencoded({extended:false}))
app.use(express.json())
app.use(express.static(path.join(__dirname,'./public')))

app.get('/*',(req , res)=>{

    res.status(404).sendFile(path.join(__dirname,'views','404.html'));
})
//app.get('/hello(.html)?',(req,res,next)=>{
  //  console.log("we are try to acces this file")
    //next()
{/*,(req,res)=>{
    res.send("hi hello makkale")
})
app.get('/*',(req , res)=>{

    res.status(404).sendFile(path.join(__dirname,'views','404.html'));
})
const one=(req,res,next)=>{
    console.log("one")
    next()
}
const two=(req,res,next)=>{
    console.log("two")
    next()
}
const three=(req,res)=>{
    console.log("three")
    res.send("finished")
}
app.get('/chain(.html)?',[one,two,three])*/}
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));