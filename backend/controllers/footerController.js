import Footer from '../models/Footer.js';

export const getFooter = async (req, res) => {
    try {
        let footer = await Footer.findOne();
        if (!footer) {
            // Seed default footer if database is empty
            const defaultData = {
                primaryPhone: '+91 7703977691',
                landlinePhone: '011-43216115',
                primaryEmail: 'info@gauryatechnologies.com',
                salesEmail: 'sales@gauryatechnologies.com',
                address: 'Plot No. C-37, Sainik Nagar Uttam Nagar, New Delhi, Pin- 110059',
                offices: [
                    { label: 'CORPORATE OFFICE', value: 'Plot No. C-37, Sainik Nagar Uttam Nagar, New Delhi, Pin- 110059' },
                    { label: 'REGIONAL OFFICE', value: 'Cabin 3, No. 502, Corp Arena, Piramal Nagar, Goregaon West, Mumbai - 400104, Maharashtra' },
                    { label: 'REGIONAL OFFICE', value: 'House No. 1770/A, St. No. 6/7, Suraj Nagar Tedi Road, New Shimlapuri, Ludhiana (Pb.) - 141003' }
                ],
                phones: [
                    { label: 'Mobile', value: '+91 7703977691' },
                    { label: 'Landline', value: '011-43216115' }
                ],
                facebookUrl: '#',
                instagramUrl: '#',
                linkedinUrl: '#',
                description: 'Gaurya Technologies Private Limited is a leading digital and financial service provider in India. Since 2026, we have enabled fintech innovations and white-labeled gateway architectures.',
                copyright: '© 2026 Gaurya Technologies Private Limited. All Rights Reserved.'
            };
            footer = await Footer.create(defaultData);
        }
        res.json(footer);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving footer configuration', error: error.message });
    }
};

export const updateFooter = async (req, res) => {
    try {
        const { primaryPhone, landlinePhone, primaryEmail, salesEmail, address, mumbaiAddress, ludhianaAddress, offices, phones, facebookUrl, instagramUrl, linkedinUrl, description, copyright } = req.body;

        let footer = await Footer.findOne();
        if (!footer) {
            footer = await Footer.create({});
        }

        await footer.update({
            primaryPhone: primaryPhone !== undefined ? primaryPhone : footer.primaryPhone,
            landlinePhone: landlinePhone !== undefined ? landlinePhone : footer.landlinePhone,
            primaryEmail: primaryEmail !== undefined ? primaryEmail : footer.primaryEmail,
            salesEmail: salesEmail !== undefined ? salesEmail : footer.salesEmail,
            address: address !== undefined ? address : footer.address,
            mumbaiAddress: mumbaiAddress !== undefined ? mumbaiAddress : footer.mumbaiAddress,
            ludhianaAddress: ludhianaAddress !== undefined ? ludhianaAddress : footer.ludhianaAddress,
            offices: offices !== undefined ? offices : footer.offices,
            phones: phones !== undefined ? phones : footer.phones,
            facebookUrl: facebookUrl !== undefined ? facebookUrl : footer.facebookUrl,
            instagramUrl: instagramUrl !== undefined ? instagramUrl : footer.instagramUrl,
            linkedinUrl: linkedinUrl !== undefined ? linkedinUrl : footer.linkedinUrl,
            description: description !== undefined ? description : footer.description,
            copyright: copyright !== undefined ? copyright : footer.copyright,
        });

        res.json(footer);
    } catch (error) {
        res.status(500).json({ message: 'Error updating footer configuration', error: error.message });
    }
};
