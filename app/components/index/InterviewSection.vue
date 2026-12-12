<script setup>
import { onMounted } from 'vue'

const { gsap, initGsap } = useGsap()

onMounted(() => {
    initGsap(() => {})
})
</script>

<template>
    <div id="interview">
        <div class="middle-container">
            <p class="why sub-1">为什么写操作系统时要忍受 C 的低级语法？</p>
            <p class="why sub-1">为什么 C# 如此优雅却难以用于系统开发？</p>
            <p class="why sub-1">为什么我会的编程语言一到裸机就要砍语法？</p>
            <br />
            <br />
            <br />
            <h3>“<span class="chunk">我需要一门语言，</span><br /><span class="chunk">使我能够用我喜欢的语法，</span><span class="chunk">写我想写的任何东西。</span>”</h3>
            <br />
            <p>—— WillowTree1184</p>
            <p class="sub-2">NovaSharp 编程语言 项目发起者 & 语法设计者</p>
        </div>
    </div>
</template>

<style scoped>
#interview {
}
</style>
