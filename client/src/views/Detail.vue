<template>
  <div class="detail-view min-h-screen bg-bg-primary">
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
        <button 
          @click="deleteEntry"
          class="flex items-center gap-2 px-4 py-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all text-sm font-medium"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          删除
        </button>
      </div>
    </header>

    <main class="max-w-4xl mx-auto px-6 py-8">
      <div v-if="loading" class="flex flex-col items-center justify-center py-20">
        <div class="w-12 h-12 border-3 border-accent border-t-transparent rounded-full animate-spin mb-4"></div>
        <div class="text-text-secondary">加载中...</div>
      </div>

      <div v-else-if="entry" class="space-y-8">
        <div class="flex flex-wrap items-center gap-3 text-sm text-text-secondary">
          <div class="flex items-center gap-2 px-3 py-1.5 bg-bg-tertiary rounded-lg">
            <svg class="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>{{ formatDate(entry.date) }}</span>
          </div>
          <span class="text-text-secondary/40">·</span>
          <div class="flex items-center gap-2 px-3 py-1.5 bg-bg-tertiary rounded-lg">
            <svg class="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
            <span>{{ getTypeLabel(entry.type) }}</span>
          </div>
          <span class="text-text-secondary/40">·</span>
          <div class="flex items-center gap-2 px-3 py-1.5 bg-bg-tertiary rounded-lg">
            <svg class="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{{ formatTime(entry.created_at) }}</span>
          </div>
        </div>

        <div class="space-y-4">
          <div class="flex items-start gap-4">
            <h1 class="text-3xl font-bold text-text-primary flex-1">
              {{ entry.title || '无标题' }}
            </h1>
            <MoodTag :mood="entry.mood" />
          </div>
        </div>

        <div class="prose prose-invert max-w-none">
          <div class="bg-gradient-to-br from-bg-secondary to-bg-tertiary rounded-xl p-8 border border-bg-tertiary">
            <p class="text-text-primary whitespace-pre-wrap leading-relaxed text-lg">
              {{ entry.content }}
            </p>
          </div>
        </div>

        <div v-if="entry.images && entry.images.length > 0" class="space-y-4">
          <div class="flex items-center gap-2">
            <svg class="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <h3 class="text-lg font-medium text-text-primary">图片 ({{ entry.images.length }})</h3>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div 
              v-for="(image, index) in entry.images" 
              :key="index"
              class="group relative aspect-video overflow-hidden rounded-xl border border-bg-tertiary cursor-pointer"
              @click="openImage(image)"
            >
              <img 
                :src="getImageUrl(image)" 
                class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div class="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                <svg class="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="text-center py-20">
        <div class="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-bg-tertiary to-bg-secondary rounded-2xl flex items-center justify-center">
          <svg class="w-12 h-12 text-text-secondary opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 class="text-2xl font-medium text-text-primary mb-2">记录不存在</h2>
        <p class="text-text-secondary mb-6">这条记录可能已被删除或不存在</p>
        <button 
          @click="goBack"
          class="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-accent to-purple-500 hover:from-accent-hover hover:to-purple-600 text-white rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
          返回首页
        </button>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { entriesApi, getImageUrl } from '@/api/entries';
import MoodTag from '@/components/MoodTag.vue';

const router = useRouter();
const route = useRoute();

const entry = ref(null);
const loading = ref(true);

onMounted(async () => {
  await loadEntry();
});

const loadEntry = async () => {
  try {
    loading.value = true;
    const id = route.params.id;
    entry.value = await entriesApi.getById(id);
  } catch (error) {
    console.error('Failed to load entry:', error);
  } finally {
    loading.value = false;
  }
};

const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const formatTime = (isoString) => {
  const date = new Date(isoString);
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
};

const getTypeLabel = (type) => {
  const labels = {
    note: '笔记',
    thought: '想法',
    mood: '心情',
    idea: '创意'
  };
  return labels[type] || type;
};

const openImage = (image) => {
  window.open(getImageUrl(image), '_blank');
};

const deleteEntry = async () => {
  if (!confirm('确定要删除这条记录吗？')) {
    return;
  }

  try {
    await entriesApi.delete(entry.value.id);
    router.push('/');
  } catch (error) {
    console.error('Failed to delete entry:', error);
    alert('删除失败，请重试');
  }
};

const goBack = () => {
  router.push('/');
};
</script>
