import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
    app: {
        head: {
            title: 'NovaSharp the Programming Language',
            meta: [
                { name: 'viewport', content: 'width=device-width, initial-scale=1' },
                { name: 'color-scheme', content: 'light dark' },
            ],
            link: [
                {
                    rel: 'icon',
                    type: 'image/svg+xml',
                    href: 'https://logo.novasharp.org/favicon/favicon.svg',
                },
                {
                    rel: 'icon',
                    type: 'image/webp',
                    sizes: '32x32',
                    href: 'https://logo.novasharp.org/favicon/favicon-32x32.webp',
                },
                {
                    rel: 'icon',
                    type: 'image/png',
                    sizes: '32x32',
                    href: 'https://logo.novasharp.org/favicon/favicon-32x32.png',
                },
            ],
        },
    },
    css: ['~/assets/css/main.scss', '@fontsource/jetbrains-mono/400.css', '@fontsource/jetbrains-mono/500.css', '@fontsource/jetbrains-mono/700.css', '@fontsource/jetbrains-mono/800.css'],
    modules: ['@nuxtjs/color-mode'],
    vite: {
        css: {
            lightningcss: {},
        },
    },
})
