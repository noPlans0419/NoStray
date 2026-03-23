<template>
  <el-row :gutter="16" class="pet-list">
    <el-col v-for="pet in pets" :key="pet.id" :xs="24" :sm="12" :md="8" :lg="6">
      <PetCard :pet="pet" />
    </el-col>
  </el-row>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import type { PropType } from 'vue';
import PetCard from '../PetCard/PetCard.vue';
import type { Pet } from '../../types/pet';

export default defineComponent({
  name: 'PetList',
  components: {
    PetCard,
  },
  props: {
    pets: {
      type: Array as PropType<Pet[]>,
      required: true,
    },
  },
});
</script>

<style scoped lang="scss" src="./PetList.module.scss"></style>
