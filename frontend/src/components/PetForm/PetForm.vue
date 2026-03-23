<template>
  <el-card class="card" shadow="never">
    <el-text tag="h3" size="large" class="title">Publish a New Pet</el-text>
    <el-form ref="formRef" label-position="top" :model="petData" :rules="rules">
      <el-divider content-position="left">Required Information</el-divider>
      <el-row :gutter="16">
        <el-col :xs="24" :sm="12">
          <el-form-item label="Photo" prop="photoUrl">
            <div class="photo-upload">
              <el-input v-model="petData.photoUrl" placeholder="Local path or https://..." readonly>
                <template #append>
                  <el-button @click="triggerFileInput">
                    <el-icon><Upload /></el-icon> Select
                  </el-button>
                </template>
              </el-input>
              <input 
                type="file" 
                ref="fileInputRef" 
                accept="image/*" 
                style="display: none" 
                @change="handleFileChange" 
              />
              <el-image v-if="petData.photoUrl" class="photo-preview" :src="petData.photoUrl" fit="cover" />
            </div>
          </el-form-item>
        </el-col>

        <el-col :xs="24">
          <el-form-item label="Description" prop="description">
            <el-input v-model="petData.description" type="textarea" :rows="4" placeholder="Please describe the pet's background, health status, and why it needs a new home..." />
          </el-form-item>
        </el-col>
      </el-row>

      <el-divider content-position="left">Optional Information</el-divider>
      <el-row :gutter="16">
        <el-col :xs="24" :sm="12">
          <el-form-item label="Name" prop="name">
            <el-input v-model="petData.name" placeholder="Leave blank if unknown" />
          </el-form-item>
        </el-col>

        <el-col :xs="24" :sm="12">
          <el-form-item label="Age" prop="age">
            <el-input v-model="ageValue" placeholder="Number only" type="number" :controls="false">
              <template #append>
                <el-select v-model="ageUnit" style="width: 100px" placeholder="Unit">
                  <el-option label="year" value="year" />
                  <el-option label="month" value="month" />
                  <el-option label="day" value="day" />
                </el-select>
              </template>
            </el-input>
          </el-form-item>
        </el-col>

        <el-col :xs="24" :sm="12">
          <el-form-item label="Breed" prop="breed">
            <el-input v-model="petData.breed" placeholder="Leave blank if unknown" />
          </el-form-item>
        </el-col>

        <el-col :xs="24" :sm="12">
          <el-form-item label="Gender" prop="gender">
            <el-select v-model="petData.gender" clearable placeholder="Select" style="width: 100%">
              <el-option label="male" value="male" />
              <el-option label="female" value="female" />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-space>
        <el-button type="primary" @click="submit">Publish</el-button>
        <el-button @click="reset">Reset</el-button>
      </el-space>
    </el-form>
  </el-card>
</template>

<script lang="ts">
import { defineComponent, ref, watch } from 'vue';
import { Upload } from '@element-plus/icons-vue';
import type { FormInstance, FormRules } from 'element-plus';
import type { CreatePetDto } from '../../types/pet';

export default defineComponent({
  name: 'PetForm',
  components: { Upload },
  emits: ['submit-pet'],
  setup(_, { emit }) {
    const formRef = ref<FormInstance>();
    const fileInputRef = ref<HTMLInputElement>();
    
    const petData = ref<CreatePetDto>({
      photoUrl: '',
      description: '',
      name: '',
      breed: '',
      age: undefined,
      gender: undefined,
    });

    const ageValue = ref<string>('');
    const ageUnit = ref<'year' | 'month' | 'day'>('year');
    
    watch([ageValue, ageUnit], () => {
      petData.value.age = ageValue.value ? `${ageValue.value}${ageUnit.value}` : undefined;
    }, { immediate: true });

    const rules: FormRules<CreatePetDto> = {
      photoUrl: [{ required: true, message: 'Please select or input photo url', trigger: 'change' }],
      description: [{ required: true, message: 'Please input description', trigger: 'blur' }],
    };

    const triggerFileInput = () => {
      fileInputRef.value?.click();
    };

    const handleFileChange = (e: Event) => {
      const target = e.target as HTMLInputElement;
      if (target.files && target.files.length > 0) {
        const file = target.files[0];
        // 暂存：将本地文件转为 object URL 供预览或后续处理
        // 注意：真实上传通常在这里调用上传 API 获取 url，目前仅暂存路径模拟
        petData.value.photoUrl = URL.createObjectURL(file);
      }
    };

    const submit = async () => {
      const ok = await formRef.value?.validate().catch(() => false);
      if (!ok) return;
      emit('submit-pet', petData.value);
    };

    const reset = () => {
      petData.value = {
        photoUrl: '',
        description: '',
        name: '',
        breed: '',
        age: undefined,
        gender: undefined,
      };
      ageValue.value = '';
      ageUnit.value = 'year';
      if (fileInputRef.value) fileInputRef.value.value = '';
      formRef.value?.clearValidate();
    };

    return {
      formRef,
      fileInputRef,
      petData,
      ageValue,
      ageUnit,
      rules,
      triggerFileInput,
      handleFileChange,
      submit,
      reset,
    };
  },
});
</script>

<style scoped lang="scss" src="./PetForm.module.scss"></style>
