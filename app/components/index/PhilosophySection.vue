<script setup></script>

<template>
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
