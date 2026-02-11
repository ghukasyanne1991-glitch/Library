import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
    res.send('Library API running');
});

export default router;
