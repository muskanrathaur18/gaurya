import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const SEOMeta = ({
    title,
    description,
    keywords,
    canonicalUrl,
    ogTitle,
    ogDescription,
    ogImage,
    ogType = 'website',
    twitterCard = 'summary_large_image',
    schema
}) => {
    const location = useLocation()
    const currentUrl = canonicalUrl || `https://gauryatechnologies.com${location.pathname}`

    useEffect(() => {
        if (title) document.title = title

        const setMetaTag = (attrName, attrValue, content) => {
            let element = document.querySelector(`meta[${attrName}="${attrValue}"]`)
            if (!element) {
                element = document.createElement('meta')
                element.setAttribute(attrName, attrValue)
                document.head.appendChild(element)
            }
            element.setAttribute('content', content || '')
        }

        if (description) setMetaTag('name', 'description', description)
        if (keywords) setMetaTag('name', 'keywords', keywords)

        setMetaTag('property', 'og:title', ogTitle || title)
        setMetaTag('property', 'og:description', ogDescription || description)
        setMetaTag('property', 'og:url', currentUrl)
        setMetaTag('property', 'og:type', ogType)
        setMetaTag('property', 'og:image', ogImage || 'https://gauryatechnologies.com/logo.png')
        setMetaTag('property', 'og:site_name', 'Gaurya Technologies')

        setMetaTag('name', 'twitter:card', twitterCard)
        setMetaTag('name', 'twitter:title', ogTitle || title)
        setMetaTag('name', 'twitter:description', ogDescription || description)
        setMetaTag('name', 'twitter:image', ogImage || 'https://gauryatechnologies.com/logo.png')

        let canonicalLink = document.querySelector('link[rel="canonical"]')
        if (!canonicalLink) {
            canonicalLink = document.createElement('link')
            canonicalLink.setAttribute('rel', 'canonical')
            document.head.appendChild(canonicalLink)
        }
        canonicalLink.setAttribute('href', currentUrl)

        let schemaScript = document.getElementById('seo-schema')
        if (schemaScript) schemaScript.remove()
        if (schema) {
            schemaScript = document.createElement('script')
            schemaScript.id = 'seo-schema'
            schemaScript.type = 'application/ld+json'
            schemaScript.text = JSON.stringify(schema)
            document.head.appendChild(schemaScript)
        }

        return () => {
            const s = document.getElementById('seo-schema')
            if (s) s.remove()
        }
    }, [title, description, keywords, currentUrl, ogTitle, ogDescription, ogImage, ogType, twitterCard, schema])

    return null
}

export default SEOMeta

