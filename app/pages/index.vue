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
    <div id="interview">
        <div class="middle-container">
            <p class="sub-1">为什么写操作系统时要忍受 C 的低级语法？</p>
            <p class="sub-1">为什么 C# 如此优雅却难以用于系统开发？</p>
            <p class="sub-1">为什么我会的编程语言一到裸机就要砍语法？</p>
            <br />
            <br />
            <br />
            <h3>“<span class="chunk">我需要一门语言，</span><br /><span class="chunk">使我能够用我喜欢的语法，</span><span class="chunk">写我想写的任何东西。</span>”</h3>
            <br />
            <p>—— WillowTree1184</p>
            <p class="sub-2">NovaSharp 编程语言 项目发起者 & 语法设计者</p>
        </div>
    </div>
    <div id="philosophy" class="middle-container">
        <h2>NovaSharp 设计哲学</h2>
        <p class="sub-1">Our design philosophy</p>
        <br />
        <br />
        <div class="id-box">
            <h3 class="id">01</h3>
            <h3>不依赖特定操作系统</h3>
            <p>在 ExitBootServices 后的裸机环境中，全语法功能可用</p>
        </div>
        <br />
        <div class="id-box">
            <h3 class="id">02</h3>
            <h3>基本安全零认知代价</h3>
            <p>基本安全默认生效；程序员应当为每一次危险行为书写记号，而不是安全行为</p>
        </div>
        <br />
        <div class="id-box">
            <h3 class="id">03</h3>
            <h3>将控制权还给开发者</h3>
            <p>编译器默认仅对语法错误与静态语义错误报错</p>
        </div>
        <br />
        <div class="id-box">
            <h3 class="id">04</h3>
            <h3>显式语义</h3>
            <p>隐式控制流的存在性仅与语义有关，不存在语义之外的隐式控制流</p>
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
    /* background-color: var(--color-gray-8); */
    margin-top: 8em;
    padding: 4em 0;
}

#philosophy {
    margin-top: 4em;
}

.id-box {
    display: grid;
    column-gap: 1em;
    grid-template-columns: auto 1fr;
}

.id-box .id {
    grid-column: 1;
}

.id-box *:not(.id) {
    grid-column: 2;
}
</style>
