<template>
  <div class="pet-detail">
    <el-skeleton v-if="!pet" animated :rows="6" />
    <el-card v-else class="card" shadow="never">
      <template #header>
        <div class="header">{{ pet.name || 'Unknown' }}</div>
      </template>
      <div
        class="photo-frame"
        style="height: 240px; max-height: 240px; width: 100%; overflow: hidden; border-radius: 8px; background: #f5f7fa; margin-bottom: 16px"
      >
        <el-image class="photo" :src="pet.photoUrl" fit="contain" style="width: 100%; height: 100%" />
      </div>
      <el-descriptions class="desc" border :column="1">
        <el-descriptions-item label="Breed">{{ pet.breed || 'N/A' }}</el-descriptions-item>
        <el-descriptions-item label="Age">{{ pet.age || 'N/A' }}</el-descriptions-item>
        <el-descriptions-item label="Gender">{{ pet.gender || 'N/A' }}</el-descriptions-item>
        <el-descriptions-item label="Status">{{ pet.status }}</el-descriptions-item>
        <el-descriptions-item label="Description">{{ pet.description }}</el-descriptions-item>
        <el-descriptions-item v-if="pet.createdAt" label="Published">{{ new Date(pet.createdAt).toLocaleDateString() }}</el-descriptions-item>
      </el-descriptions>
    </el-card>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import type { PropType } from 'vue';
import type { Pet } from '../../types/pet';

export default defineComponent({
  name: 'PetDetail',
  props: {
    pet: {
      type: Object as PropType<Pet>,
      required: false,
    },
  },
});
</script>

<style scoped lang="scss" src="./PetDetail.module.scss"></style>
