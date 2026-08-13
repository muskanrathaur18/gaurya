import Partner from '../models/Partner.js';

export const getPartners = async (req, res) => {
    try {
        const partners = await Partner.findAll({ order: [['createdAt', 'ASC']] });
        res.json(partners);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving partners', error: error.message });
    }
};

export const createPartner = async (req, res) => {
    try {
        const { name, sector, desc, logo, link } = req.body;
        if (!name) {
            return res.status(400).json({ message: 'Partner name is required' });
        }

        const partner = await Partner.create({
            name,
            sector: sector || '',
            desc: desc || '',
            logo: logo || '/assets/default-logo.png',
            link: link || '#',
        });

        res.status(201).json(partner);
    } catch (error) {
        res.status(500).json({ message: 'Error creating partner', error: error.message });
    }
};

export const updatePartner = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, sector, desc, logo, link } = req.body;

        const partner = await Partner.findByPk(id);
        if (!partner) {
            return res.status(404).json({ message: 'Partner not found' });
        }

        await partner.update({
            name: name !== undefined ? name : partner.name,
            sector: sector !== undefined ? sector : partner.sector,
            desc: desc !== undefined ? desc : partner.desc,
            logo: logo !== undefined ? logo : partner.logo,
            link: link !== undefined ? link : partner.link,
        });

        res.json(partner);
    } catch (error) {
        res.status(500).json({ message: 'Error updating partner', error: error.message });
    }
};

export const deletePartner = async (req, res) => {
    try {
        const { id } = req.params;
        const partner = await Partner.findByPk(id);
        if (!partner) {
            return res.status(404).json({ message: 'Partner not found' });
        }
        await partner.destroy();
        res.json({ message: 'Partner deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting partner', error: error.message });
    }
};
