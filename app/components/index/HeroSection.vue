<script setup>
import { onMounted } from 'vue'
import { siGithub } from 'simple-icons'

const { gsap, initGsap } = useGsap()

onMounted(() => {
    initGsap(() => {
        const range = {
            trigger: '#hero',
            start: 'top top',
            end: 'center top',
            scrub: true,
        }

        gsap.to('.partical-wapper', {
            opacity: 0,
            ease: 'none',
            scrollTrigger: range,
        })
        gsap.to('#hero .text', {
            yPercent: -100,
            ease: 'none',
            scrollTrigger: range,
        })
    })
})
</script>

<template>
    <div id="hero" class="middle-container">
        <div class="container">
            <div class="partical-wapper">
                <client-only>
                    <Particle class="partical-effect" src="https://logo.novasharp.org/favicon/favicon.svg" />
                </client-only>
            </div>
            <div class="text">
                <img src="https://logo.novasharp.org/favicon/favicon.svg" alt="favicon" style="width: 2em; transform: translateX(-2px)" />
                <h1 class="upper"><strong>NovaSharp</strong></h1>
                <p>
                    <span class="chunk">混合范式的编译型通用编程语言，</span>
                    <span class="chunk">正在设计中，</span>
                    <span class="chunk">正值 Beta 1.1</span>
                </p>
                <br />
                <div class="action-list">
                    <a class="highlight button" href="https://github.com/NovaSharpCommunity/LanguageSpecification" target="_blank" rel="noopener noreferrer">语法文档 &raquo;</a>
                    <a class="button" href="https://github.com/WillowTree1184/ai-nsc" target="_blank" rel="noopener noreferrer">编译器原型</a>
                    <a class="button" href="https://github.com/NovaSharpCommunity" target="_blank" rel="noopener noreferrer">
                        <span class="icon" v-html="siGithub.svg" style="transform: scale(105%)" />
                        GitHub
                    </a>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
#hero {
    position: relative;
    display: grid;
    grid-template-rows: 2fr 3fr 2fr;
    height: 100vh;
    z-index: 1;
}

.container {
    grid-row: 2;
    display: flex;
    align-items: end;
}

.partical-effect {
    position: absolute;
    top: 0;
    left: auto;
    bottom: 0;
    right: 0;
    width: min(46em, 100%);
    height: 100%;
    z-index: -999;
}
</style>
