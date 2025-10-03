const { getAllCompanies, createCompany, updateCompany, deleteCompany, createRecruiter } = require("../controllers/adminController");
const { isAuthenticated, allowUsers } = require("../middlewares/auth");
const express=require('express');
const companyRouter = express.Router();
companyRouter.use(isAuthenticated);
companyRouter.use(allowUsers(['admin']));

companyRouter.post('/',createCompany);
companyRouter.get('/',getAllCompanies);
companyRouter.put('/:id', updateCompany);
companyRouter.delete('/:id', deleteCompany);

// recruiter management
companyRouter.post('/recruiters', createRecruiter);


module.exports=companyRouter;