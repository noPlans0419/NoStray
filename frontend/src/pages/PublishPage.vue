<template>
  <div class="publish-page">
    <el-text tag="h2" size="large" class="title">Publish</el-text>
    <PetForm @submit-pet="handlePublish" />
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import PetForm from '../components/PetForm/PetForm.vue';
import type { CreatePetDto } from '../types/pet';
import { createPet } from '../api/pets';

export default defineComponent({
  name: 'PublishPage',
  components: {
    PetForm,
  },
  setup() {
    const submitting = ref(false);

    const handlePublish = async (petData: CreatePetDto) => {
      if (submitting.value) return;
      submitting.value = true;
      try {
        const res = await createPet(petData);
        ElMessage.success('Pet published successfully');
        await ElMessageBox.alert(`Delete token: ${res.delete_token}`, 'Created', {
          confirmButtonText: 'OK',
        });
      } catch (e) {
        ElMessage.error(e instanceof Error ? e.message : 'Publish failed');
      } finally {
        submitting.value = false;
      }
    };

    return {
      handlePublish,
      submitting,
    };
  },
});
</script>

<style lang="scss" scoped>
.publish-page {
  padding: 8px;
}

.title {
  margin: 0 0 12px;
}
</style>
