const API_BASE_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api`;

const handleResponse = async (response) => {
    if (!response.ok) {
        let errorMessage = 'Something went wrong';
        try {
            const errorData = await response.json();
            errorMessage = errorData.message || errorMessage;
        } catch (e) {
            // JSON parsing failed, use status text
            errorMessage = response.statusText || errorMessage;
        }
        throw new Error(errorMessage);
    }
    return response.json();
};

export const api = {
    // --- Blogs API ---
    blogs: {
        getAll: async () => {
            const res = await fetch(`${API_BASE_URL}/blogs`);
            return handleResponse(res);
        },
        getBySlug: async (slug) => {
            const res = await fetch(`${API_BASE_URL}/blogs/${slug}`);
            return handleResponse(res);
        },
        create: async (blogData) => {
            const res = await fetch(`${API_BASE_URL}/blogs`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(blogData),
            });
            return handleResponse(res);
        },
        update: async (id, blogData) => {
            const res = await fetch(`${API_BASE_URL}/blogs/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(blogData),
            });
            return handleResponse(res);
        },
        delete: async (id) => {
            const res = await fetch(`${API_BASE_URL}/blogs/${id}`, {
                method: 'DELETE',
            });
            return handleResponse(res);
        },
    },

    // --- Partners API ---
    partners: {
        getAll: async () => {
            const res = await fetch(`${API_BASE_URL}/partners`);
            return handleResponse(res);
        },
        create: async (partnerData) => {
            const res = await fetch(`${API_BASE_URL}/partners`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(partnerData),
            });
            return handleResponse(res);
        },
        update: async (id, partnerData) => {
            const res = await fetch(`${API_BASE_URL}/partners/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(partnerData),
            });
            return handleResponse(res);
        },
        delete: async (id) => {
            const res = await fetch(`${API_BASE_URL}/partners/${id}`, {
                method: 'DELETE',
            });
            return handleResponse(res);
        },
    },

    // --- Footer API ---
    footer: {
        get: async () => {
            const res = await fetch(`${API_BASE_URL}/footer`);
            return handleResponse(res);
        },
        update: async (footerData) => {
            const res = await fetch(`${API_BASE_URL}/footer`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(footerData),
            });
            return handleResponse(res);
        },
    },
};

