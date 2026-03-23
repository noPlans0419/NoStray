<template>
  <div class="sider">
    <div class="brand" @click="goHome">NoStray</div>
    <el-menu router :default-active="active" class="menu">
      <el-menu-item index="/">
        <el-icon><House /></el-icon>
        <span>Home</span>
      </el-menu-item>
      <el-sub-menu index="/publish">
        <template #title>
          <el-icon><Edit /></el-icon>
          <span>Publish</span>
        </template>
        <el-menu-item index="/publish/new">New</el-menu-item>
        <el-menu-item index="/publish/update">Update</el-menu-item>
      </el-sub-menu>
    </el-menu>
  </div>
</template>

<script lang="ts">
import { defineComponent, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { Edit, House } from '@element-plus/icons-vue';

export default defineComponent({
  name: 'Sidebar',
  components: { Edit, House },
  setup() {
    const route = useRoute();
    const router = useRouter();

    const active = computed(() => route.path);

    const goHome = () => {
      router.push('/');
    };

    return { active, goHome };
  },
});
</script>

<style scoped lang="scss" src="./Sidebar.module.scss"></style>
