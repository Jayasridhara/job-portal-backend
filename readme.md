Job portal application

this is a job portal application built with react application 
user authentication 
browse job listing  edit del
search and filter job
apply for job
view and manage job

recruiter

recruiter authencuition
post new jonblistenoing 
manage job listening 
view applicatipn
update the status of application 
admin:-admin authentication (log in , log out)

admin :
admin authentication(log in ,log out)
manage recuiter 
manage companies 


logger creation:

const looger=async(req,res,next)=>{
    console.log(`${req.method} ${req.}`)
}


enable logger : 
app.use(logger) -->app.js

git ignore-> log/ -->log file

app.use(cookieParser())



routes->errorRoutes.js

app.use(errorRoutes)

add email:
email.js

npm install nodemailer

using gmail->

createtransport

nodemailer -> require

google app password in env

google_user_email in env

const transport =nodemailer.createTransport({
    service:gmail,
    secure:false,
    auth:{
        user:google_user_EMAIL,
        pass:Google_app_passwors
    }
})

const sendEmail=async(to,subject,text)=>{
    const mailoption
}

trigger email in login controlller:


await sendEmail();

model
company.js
const mongoose

mongoose.model---> company , companyschema,comapnies
const comapnySchema =new mongoose.schema({
    name
    description,
    website
    logo
    industry
    location
    size
    founderyear
    creaatedBy

})

job.js

const mongoose=require(")
const jobSchema=new mongoose.schema({

    title
    description
    requirement
    salary:{
        min:{}
        max
        currency

    },
    location
    {
        type:string,
        required:true,
        enum:["Full-time",part-time,]

    },
    experience:{

    }
    skill:
    company

    postedBy
    applictaionDeadline
    isActive
    applicationCount

})
routes

company routes.js

app.use()

comapny controller.js
const createCompany=async(req,res)=>{
    try{
        const {name,description,website,industry,location,size,founderYear,
        createdBy:req.userId}
    }
    catch{  


    }
}

const getAllCompanies=async(req,res)=>{
    try{

    }
    catch{

    }
}

//comapnyRoutes
cosnt 
createCOmapmy
getAllcomapny
update
delete company

const createrecruiter
try{
    const {name,email,password,companyid}=req.bosy

}
catch(error){
    res
}



recuiter/job
recuiter/job/:id/application

