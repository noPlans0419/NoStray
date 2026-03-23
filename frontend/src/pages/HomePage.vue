<template>
  <div class="home-page">
    <el-text tag="h2" size="large" class="title">Pets</el-text>
    <el-skeleton v-if="loading" animated :rows="6" />
    <el-alert
      v-else-if="error"
      :title="error"
      type="error"
      show-icon
      :closable="false"
      class="error"
    />
    <el-empty v-else-if="pets.length === 0" description="No pets yet" />
    <PetList v-else :pets="pets" />
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import PetList from '../components/PetList/PetList.vue';
import type { Pet } from '../types/pet';
import { listPets } from '../api/pets';

export default defineComponent({
  name: 'HomePage',
  components: {
    PetList,
  },
  setup() {
    const pets = ref<Pet[]>([]);
    const loading = ref(false);
    const error = ref<string | null>(null);

    const fetchPets = async () => {
      loading.value = true;
      error.value = null;
      try {
        pets.value = await listPets();
      } catch (e) {
        error.value = e instanceof Error ? e.message : 'Failed to load pets';
      } finally {
        loading.value = false;
      }
    };

    fetchPets();

    return {
      pets,
      loading,
      error,
    };
  },
});
</script>

<style lang="scss" scoped>
.home-page {
  padding: 8px;
}

.title {
  margin: 0 0 12px;
}

.error {
  margin-bottom: 12px;
}
</style>
