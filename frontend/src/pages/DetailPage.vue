<template>
  <div class="detail-page">
    <el-page-header class="header" @back="goBack">
      <template #content>
        <span>{{ pet?.name || 'Detail' }}</span>
      </template>
    </el-page-header>
    <el-alert
      v-if="error"
      :title="error"
      type="error"
      show-icon
      :closable="false"
      class="error"
    />
    <PetDetail :pet="pet" />
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import PetDetail from '../components/PetDetail/PetDetail.vue';
import type { Pet } from '../types/pet';
import { getPet } from '../api/pets';

export default defineComponent({
  name: 'DetailPage',
  components: {
    PetDetail,
  },
  setup() {
    const route = useRoute();
    const router = useRouter();
    const pet = ref<Pet | undefined>(undefined);
    const error = ref<string | null>(null);

    const fetchPetDetail = async (id: number) => {
      error.value = null;
      pet.value = undefined;
      try {
        pet.value = await getPet(id);
      } catch (e) {
        error.value = e instanceof Error ? e.message : 'Failed to load pet';
      }
    };

    onMounted(() => {
      const petId = Number(route.params.id);
      if (petId) {
        fetchPetDetail(petId);
      }
    });

    return {
      pet,
      error,
      goBack: () => router.push('/'),
    };
  },
});
</script>

<style lang="scss" scoped>
.detail-page {
  padding: 8px;
}

.header {
  margin-bottom: 12px;
}

.error {
  margin-bottom: 12px;
}
</style>
