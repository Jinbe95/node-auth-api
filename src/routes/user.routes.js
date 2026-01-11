import { Router } from "express";
import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = Router();

router.get('/profile', authMiddleware, (req, res) => {
    res.json({
        message: 'Perfil de usuario',
        user: req.user,
    });
});

export default router;

