export const getFooterData = () => {
    const defaultData = {
        primaryPhone: '',
        landlinePhone: '',
        primaryEmail: '',
        salesEmail: '',
        address: '',
        mumbaiAddress: '',
        ludhianaAddress: '',
        offices: [],
        phones: [],
        facebookUrl: '#',
        instagramUrl: '#',
        linkedinUrl: '#',
        description: '',
        copyright: ''
    }
    const saved = localStorage.getItem('gaurya_footer')
    if (saved) {
        try {
            const parsed = JSON.parse(saved)
            let needsSave = false
            if (!parsed.offices) {
                parsed.offices = []
                if (parsed.address) parsed.offices.push({ label: 'CORPORATE OFFICE', value: parsed.address })
                if (parsed.mumbaiAddress) parsed.offices.push({ label: 'REGIONAL OFFICE', value: parsed.mumbaiAddress })
                if (parsed.ludhianaAddress) parsed.offices.push({ label: 'REGIONAL OFFICE', value: parsed.ludhianaAddress })
                if (parsed.offices.length === 0) {
                    parsed.offices = [...defaultData.offices]
                }
                needsSave = true
            }
            if (!parsed.phones) {
                parsed.phones = []
                if (parsed.primaryPhone) parsed.phones.push({ label: 'Mobile', value: parsed.primaryPhone })
                if (parsed.landlinePhone) parsed.phones.push({ label: 'Landline', value: parsed.landlinePhone })
                if (parsed.phones.length === 0) {
                    parsed.phones = [...defaultData.phones]
                }
                needsSave = true
            }
            const merged = {
                ...defaultData,
                ...parsed
            }
            if (needsSave) {
                localStorage.setItem('gaurya_footer', JSON.stringify(merged))
            }
            return merged
        } catch (e) {
            console.error('Failed to parse gaurya_footer', e)
        }
    }
    localStorage.setItem('gaurya_footer', JSON.stringify(defaultData))
    return defaultData
}

export const saveFooterData = (data) => {
    localStorage.setItem('gaurya_footer', JSON.stringify(data))
}


