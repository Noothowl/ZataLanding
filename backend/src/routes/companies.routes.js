const router = require("express").Router();
const { deserializeUser } = require("../middlewares/deserializeUser");
const { requireAuth } = require("../middlewares/requireAuth");
const { authorize } = require("../middlewares/authorize");
const {validateResource} = require("../middlewares/validateResource");

const { createCompanySchema, updateCompanySchema  } = require("../../dist/middlewares/schemas/company.schema");
const { deleteCompanySchema, restoreCompanySchema} = require("../../dist/middlewares/schemas/common.schema");
const { createCompanyHandler, updateCompanyHandler, deleteCompanyHandler, restoreCompanyHandler, getAllCompaniesHandler, getActiveCompaniesHandler, getCompanyByIdHandler, getDeletedCompaniesHandler} = require("../controllers/companies.controller");


const ADMIN = process.env.SUPER_ADMIN_ROLE_ID;
router.use(deserializeUser);
router.use(requireAuth);

router.get("/", authorize([ADMIN]) , getAllCompaniesHandler);
router.get("/active", authorize([ADMIN]), getActiveCompaniesHandler);
router.get("/deleted", authorize([ADMIN]), getDeletedCompaniesHandler);
router.get("/:id", authorize([ADMIN]), getCompanyByIdHandler);
router.post("/", authorize([ADMIN]), validateResource(createCompanySchema), createCompanyHandler);
router.patch("/:id", authorize([ADMIN]), validateResource(updateCompanySchema), updateCompanyHandler);
router.delete("/:companyId", authorize([ADMIN]), validateResource(deleteCompanySchema), deleteCompanyHandler);
router.patch("/restore/:companyId", authorize([ADMIN]), validateResource(restoreCompanySchema), restoreCompanyHandler);

module.exports = router;