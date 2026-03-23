<template>
  <el-container class="layout">
    <el-aside class="aside" width="240px">
      <Sidebar />
    </el-aside>
    <el-main class="main-content">
      <el-scrollbar class="scroll">
        <router-view />
      </el-scrollbar>
    </el-main>
  </el-container>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import Sidebar from '../Sidebar/Sidebar.vue';

export default defineComponent({
  name: 'Layout',
  components: {
    Sidebar,
  },
});
</script>

<style scoped lang="scss" src="./Layout.module.scss"></style>
