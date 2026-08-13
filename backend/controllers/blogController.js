import Blog from '../models/Blog.js';

export const getBlogs = async (req, res) => {
    try {
        const blogs = await Blog.findAll({ order: [['createdAt', 'DESC']] });
        res.json(blogs);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving blogs', error: error.message });
    }
};

export const getBlogBySlug = async (req, res) => {
    try {
        const { slug } = req.params;
        const blog = await Blog.findOne({ where: { slug } });
        if (!blog) {
            return res.status(404).json({ message: 'Blog post not found' });
        }
        res.json(blog);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving blog post', error: error.message });
    }
};

export const createBlog = async (req, res) => {
    try {
        const { title, slug, desc, image, category, date, author, subheading, paragraphs, highlight } = req.body;
        if (!title || !slug || !desc) {
            return res.status(400).json({ message: 'Title, slug, and description are required' });
        }

        // Check if slug is duplicated
        const existing = await Blog.findOne({ where: { slug } });
        if (existing) {
            return res.status(400).json({ message: 'Blog post with this slug already exists' });
        }

        const blog = await Blog.create({
            title,
            slug,
            desc,
            image: image || 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800',
            category: category || 'General',
            date: date || new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' }),
            author: author || 'Gaurya Team',
            subheading,
            paragraphs: paragraphs || [],
            highlight,
        });

        res.status(201).json(blog);
    } catch (error) {
        res.status(500).json({ message: 'Error creating blog post', error: error.message });
    }
};

export const updateBlog = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, slug, desc, image, category, date, author, subheading, paragraphs, highlight } = req.body;

        const blog = await Blog.findByPk(id);
        if (!blog) {
            return res.status(404).json({ message: 'Blog post not found' });
        }

        // If slug is changed, verify uniqueness
        if (slug && slug !== blog.slug) {
            const existing = await Blog.findOne({ where: { slug } });
            if (existing) {
                return res.status(404).json({ message: 'Blog post with this slug already exists' });
            }
        }

        await blog.update({
            title: title !== undefined ? title : blog.title,
            slug: slug !== undefined ? slug : blog.slug,
            desc: desc !== undefined ? desc : blog.desc,
            image: image !== undefined ? image : blog.image,
            category: category !== undefined ? category : blog.category,
            date: date !== undefined ? date : blog.date,
            author: author !== undefined ? author : blog.author,
            subheading: subheading !== undefined ? subheading : blog.subheading,
            paragraphs: paragraphs !== undefined ? paragraphs : blog.paragraphs,
            highlight: highlight !== undefined ? highlight : blog.highlight,
        });

        res.json(blog);
    } catch (error) {
        res.status(500).json({ message: 'Error updating blog post', error: error.message });
    }
};

export const deleteBlog = async (req, res) => {
    try {
        const { id } = req.params;
        const blog = await Blog.findByPk(id);
        if (!blog) {
            return res.status(404).json({ message: 'Blog post not found' });
        }
        await blog.destroy();
        res.json({ message: 'Blog post deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting blog post', error: error.message });
    }
};
