import express from 'express';
import { createAudit, getAuditBySlug } from '../controllers/audit.controller.js';

const router = express.Router();

router.post('/', createAudit);
router.get('/:slug', getAuditBySlug);

export default router;
