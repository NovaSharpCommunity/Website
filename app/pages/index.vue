<script setup>
import { siGithub } from 'simple-icons'
import Particle from '../components/Particle.vue'
</script>

<template>
    <div id="hero" class="middle-container">
        <div class="container">
            <client-only>
                <Particle class="partical-effect" src="https://logo.novasharp.org/favicon/favicon.svg" />
            </client-only>
            <div>
                <img src="https://logo.novasharp.org/favicon/favicon.svg" alt="favicon" style="width: 2em; transform: translateX(-2px)" />
                <h1 class="upper"><strong>NovaSharp</strong></h1>
                <p>
                    <span class="chunk">具有高表达力的通用型编程语言，</span>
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
    <div id="interview">
        <div class="middle-container">
            <p class="sub-1">为什么写操作系统的时候就要忍受 C 的低级语法？</p>
            <p class="sub-1">为什么优雅如 C# 却难以用于系统开发？</p>
            <p class="sub-1">为什么我会的编程语言一到裸机就要砍掉一堆语法功能？</p>
            <br />
            <br />
            <br />
            <h3>“<span class="chunk">我需要一门语言，</span><br /><span class="chunk">使我能够用我喜欢的语法，</span><span class="chunk">写我想写的任何东西。</span>”</h3>
            <br />
            <p>—— WillowTree1184</p>
            <p class="sub-2">NovaSharp 编程语言 项目发起者 & 语法设计者</p>
        </div>
    </div>
    <br />
    <br />
    <div class="middle-container">
        <p class="sub-1">// 本网站正在构建中</p>
        <p class="sub-2">return Alternative(NotImplementedError());</p>
    </div>
    <br />
    <br />
</template>

<style scoped>
#hero {
    position: relative;
    display: grid;
    grid-template-rows: 2fr 3fr 2fr;
    height: 100vh;
    z-index: 1;
}

#hero .container {
    grid-row: 2;
    display: flex;
    align-items: end;
}

#hero .container .partical-effect {
    position: absolute;
    top: 0;
    left: auto;
    bottom: 0;
    right: 0;
    width: min(46em, 100%);
    height: 100%;
    z-index: -999;
}

#interview {
    background-color: var(--color-gray-8);
    margin-top: 8em;
    padding: 4em 0;
}
</style>
