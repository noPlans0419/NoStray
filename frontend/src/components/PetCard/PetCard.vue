<template>
  <el-card class="pet-card" shadow="hover">
    <el-image class="pet-image" :src="pet.photoUrl" fit="cover" />
    <div class="content">
      <div class="title">{{ pet.name || 'Unknown' }}</div>
      <el-space wrap size="small" class="meta">
        <el-tag>{{ pet.breed || 'N/A' }}</el-tag>
        <el-tag type="info">{{ pet.gender || 'N/A' }}</el-tag>
        <el-tag type="warning">{{ pet.age || 'N/A' }}</el-tag>
        <el-tag type="success">{{ pet.status }}</el-tag>
      </el-space>
      <RouterLink :to="`/pets/${pet.id}`">
        <el-button type="primary" link>View Details</el-button>
      </RouterLink>
    </div>
  </el-card>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import type { PropType } from 'vue';
import type { Pet } from '../../types/pet';

export default defineComponent({
  name: 'PetCard',
  props: {
    pet: {
      type: Object as PropType<Pet>,
      required: true,
    },
  },
});
</script>

<style scoped lang="scss" src="./PetCard.module.scss"></style>
