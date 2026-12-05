<script setup>
import { siGithub } from 'simple-icons'
import Particle from '../components/Particle.vue'
</script>

<template>
    <div class="hero">
        <div class="container">
            <client-only>
                <Particle class="partical-effect" src="https://logo.novasharp.org/favicon/favicon-128x128.png" />
            </client-only>
            <div>
                <img src="https://logo.novasharp.org/favicon/favicon.svg" alt="favicon" style="width: 2em; transform: translateX(-2px)" />
                <h1 class="upper"><strong>NovaSharp</strong></h1>
                <p>
                    <span class="chunk">具有高表达力的通用型编程语言，</span>
                    <span class="chunk">正在设计中，</span>
                    <span class="chunk">正值 Beta 1.0</span>
                </p>
                <br />
                <div class="action-list">
                    <a class="highlight button" href="https://github.com/NovaSharpCommunity/LanguageSpecification" target="_blank" rel="noopener noreferrer">前往语法设计最前沿 &raquo;</a>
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
.hero {
    position: relative;
    display: grid;
    grid-template-rows: 2fr 3fr 2fr;
    height: 100vh;
    z-index: 1;
}

.hero .container {
    grid-row: 2;
    display: flex;
    align-items: end;
}

.hero .container .partical-effect {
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
