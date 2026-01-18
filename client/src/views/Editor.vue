<template>
  <div class="editor-view min-h-screen bg-bg-primary">
    <header class="bg-bg-secondary/80 backdrop-blur-md border-b border-bg-tertiary sticky top-0 z-10">
      <div class="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
        <button 
          @click="goBack"
          class="flex items-center gap-2 px-4 py-2 text-text-secondary hover:text-text-primary hover:bg-bg-tertiary rounded-lg transition-all"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
          返回
        </button>
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 bg-gradient-to-br from-accent to-purple-500 rounded-lg flex items-center justify-center">
            <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </div>
          <span class="text-text-primary font-semibold">新建记录</span>
        </div>
        <div class="w-20"></div>
      </div>
    </header>

    <main class="max-w-4xl mx-auto px-6 py-8">
      <form @submit.prevent="handleSubmit" class="space-y-8">
        <div class="space-y-2">
          <label class="block text-sm font-medium text-text-secondary flex items-center gap-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            日期
          </label>
          <input 
            v-model="formData.date"
            type="date"
            class="w-full bg-bg-secondary border border-bg-tertiary rounded-xl px-4 py-3 text-text-primary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
            required
          />
        </div>

        <div class="space-y-2">
          <label class="block text-sm font-medium text-text-secondary flex items-center gap-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
            </svg>
            标题（可选）
          </label>
          <input 
            v-model="formData.title"
            type="text"
            placeholder="给记录起个标题..."
            class="w-full bg-bg-secondary border border-bg-tertiary rounded-xl px-4 py-3 text-text-primary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
          />
        </div>

        <div class="space-y-2">
          <label class="block text-sm font-medium text-text-secondary flex items-center gap-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            内容
          </label>
          <textarea 
            v-model="formData.content"
            rows="8"
            placeholder="写下你的想法..."
            class="w-full bg-bg-secondary border border-bg-tertiary rounded-xl px-4 py-3 text-text-primary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all resize-none scrollbar-thin leading-relaxed"
            required
          ></textarea>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div class="space-y-2">
            <label class="block text-sm font-medium text-text-secondary flex items-center gap-2">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
              类型
            </label>
            <select 
              v-model="formData.type"
              class="w-full bg-bg-secondary border border-bg-tertiary rounded-xl px-4 py-3 text-text-primary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all appearance-none cursor-pointer"
            >
              <option value="note">笔记</option>
              <option value="thought">想法</option>
              <option value="mood">心情</option>
              <option value="idea">创意</option>
            </select>
          </div>

          <div class="space-y-2">
            <label class="block text-sm font-medium text-text-secondary flex items-center gap-2">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              心情
            </label>
            <select 
              v-model="formData.mood"
              class="w-full bg-bg-secondary border border-bg-tertiary rounded-xl px-4 py-3 text-text-primary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all appearance-none cursor-pointer"
            >
              <option value="happy">开心</option>
              <option value="calm">平静</option>
              <option value="sad">难过</option>
              <option value="excited">兴奋</option>
              <option value="tired">疲惫</option>
              <option value="neutral">平静</option>
            </select>
          </div>
        </div>

        <div class="space-y-2">
          <label class="block text-sm font-medium text-text-secondary flex items-center gap-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            图片（可选）
          </label>
          <div 
            @click="triggerFileInput"
            @drop.prevent="handleDrop"
            @dragover.prevent
            class="border-2 border-dashed border-bg-tertiary rounded-xl p-12 text-center cursor-pointer hover:border-accent hover:bg-accent/5 transition-all group"
          >
            <input 
              ref="fileInput"
              type="file"
              accept="image/*"
              multiple
              @change="handleFileSelect"
              class="hidden"
            />
            <div class="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-bg-tertiary to-bg-secondary rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <svg class="w-8 h-8 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <p class="text-text-secondary font-medium mb-1">点击或拖拽上传图片</p>
            <p class="text-text-secondary text-sm opacity-60">支持 JPEG、PNG、GIF、WebP 格式，最大 10MB</p>
          </div>

          <div v-if="previewImages.length > 0" class="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4">
            <div 
              v-for="(img, index) in previewImages" 
              :key="index"
              class="relative group aspect-square"
            >
              <img :src="img.preview" class="w-full h-full object-cover rounded-xl border border-bg-tertiary" />
              <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center">
                <button 
                  @click="removeImage(index)"
                  class="w-10 h-10 bg-red-500 hover:bg-red-600 rounded-full text-white flex items-center justify-center transition-colors"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="flex justify-end gap-4 pt-4">
          <button 
            type="button"
            @click="goBack"
            class="px-6 py-3 text-text-secondary hover:text-text-primary hover:bg-bg-tertiary rounded-xl font-medium transition-all"
          >
            取消
          </button>
          <button 
            type="submit"
            :disabled="submitting"
            class="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-accent to-purple-500 hover:from-accent-hover hover:to-purple-600 text-white rounded-xl font-medium transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            <svg v-if="submitting" class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
            {{ submitting ? '保存中...' : '保存记录' }}
          </button>
        </div>
      </form>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { entriesApi, uploadApi } from '@/api/entries';

const router = useRouter();
const fileInput = ref(null);

const formData = ref({
  date: '',
  title: '',
  content: '',
  type: 'note',
  mood: 'neutral'
});

const previewImages = ref([]);
const uploadingImages = ref([]);
const submitting = ref(false);

onMounted(() => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  formData.value.date = `${year}-${month}-${day}`;
});

const triggerFileInput = () => {
  fileInput.value.click();
};

const handleFileSelect = (event) => {
  const files = Array.from(event.target.files);
  processFiles(files);
};

const handleDrop = (event) => {
  const files = Array.from(event.dataTransfer.files);
  processFiles(files);
};

const processFiles = (files) => {
  files.forEach(file => {
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        previewImages.value.push({
          file,
          preview: e.target.result
        });
      };
      reader.readAsDataURL(file);
    }
  });
};

const removeImage = (index) => {
  previewImages.value.splice(index, 1);
};

const uploadImages = async () => {
  const uploadedPaths = [];
  
  for (const img of previewImages.value) {
    try {
      const result = await uploadApi.uploadImage(img.file);
      uploadedPaths.push(result.path);
    } catch (error) {
      console.error('Failed to upload image:', error);
    }
  }
  
  return uploadedPaths;
};

const handleSubmit = async () => {
  try {
    submitting.value = true;
    
    const images = await uploadImages();
    
    await entriesApi.create({
      ...formData.value,
      images
    });
    
    router.push('/');
  } catch (error) {
    console.error('Failed to create entry:', error);
    alert('保存失败，请重试');
  } finally {
    submitting.value = false;
  }
};

const goBack = () => {
  router.push('/');
};
</script>
