import express from 'express';
import { getBlogs, getBlogBySlug, createBlog, updateBlog, deleteBlog } from '../controllers/blogController.js';
import { getPartners, createPartner, updatePartner, deletePartner } from '../controllers/partnerController.js';
import { getFooter, updateFooter } from '../controllers/footerController.js';

const router = express.Router();

// Admin Login Route
router.post('/login', (req, res) => {
    const { email, password } = req.body;
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Email and password are required.' });
    }

    if (email.toLowerCase() === adminEmail.toLowerCase() && password === adminPassword) {
        return res.status(200).json({ success: true, message: 'Login successful.' });
    } else {
        return res.status(401).json({ success: false, message: 'Invalid credentials. Please check your email and password.' });
    }
});

// Blogs Routes
router.get('/blogs', getBlogs);
router.get('/blogs/:slug', getBlogBySlug);
router.post('/blogs', createBlog);
router.put('/blogs/:id', updateBlog);
router.delete('/blogs/:id', deleteBlog);

// Partners Routes
router.get('/partners', getPartners);
router.post('/partners', createPartner);
router.put('/partners/:id', updatePartner);
router.delete('/partners/:id', deletePartner);

// Footer Routes
router.get('/footer', getFooter);
router.put('/footer', updateFooter);

export default router;
