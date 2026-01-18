<template>
  <div class="editor-view min-h-screen bg-ios-bg-primary">
    <div
      class="ios-blur bg-ios-bg-secondary/80 sticky top-0 z-10 border-b border-ios-separator"
    >
      <div class="max-w-2xl mx-auto px-4 py-3">
        <div class="flex items-center justify-between">
          <button
            @click="goBack"
            class="flex items-center gap-2 px-4 py-2 text-ios-blue font-medium active:opacity-60 transition-opacity"
          >
            <svg
              class="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
            取消
          </button>
          <div class="flex items-center gap-2">
            <div
              class="w-8 h-8 bg-ios-blue rounded-xl flex items-center justify-center shadow-ios"
            >
              <svg
                class="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
            </div>
            <span class="text-xl font-bold text-ios-text-primary"
              >新建记录</span
            >
          </div>
          <div class="w-20"></div>
        </div>
      </div>
    </div>

    <main class="max-w-2xl mx-auto px-4 py-6">
      <form @submit.prevent="handleSubmit" class="space-y-6">
        <div class="ios-card rounded-ios-lg p-4">
          <div
            class="flex items-center gap-3 pb-3 border-b border-ios-separator mb-4"
          >
            <svg
              class="w-5 h-5 text-ios-blue"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <h3 class="text-lg font-semibold text-ios-text-primary">
              基本信息
            </h3>
          </div>

          <div class="space-y-4">
            <div class="space-y-2">
              <label class="block text-sm font-medium text-ios-text-secondary"
                >日期</label
              >
              <input
                v-model="formData.date"
                type="date"
                class="ios-input w-full"
                required
              />
            </div>

            <div class="space-y-2">
              <label class="block text-sm font-medium text-ios-text-secondary"
                >标题（可选）</label
              >
              <input
                v-model="formData.title"
                type="text"
                placeholder="给记录起个标题..."
                class="ios-input w-full"
              />
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-2">
                <label class="block text-sm font-medium text-ios-text-secondary"
                  >类型</label
                >
                <select
                  v-model="formData.type"
                  class="ios-input w-full appearance-none cursor-pointer"
                >
                  <option value="note">笔记</option>
                  <option value="thought">想法</option>
                  <option value="mood">心情</option>
                  <option value="idea">创意</option>
                </select>
              </div>

              <div class="space-y-2">
                <label class="block text-sm font-medium text-ios-text-secondary"
                  >心情</label
                >
                <select
                  v-model="formData.mood"
                  class="ios-input w-full appearance-none cursor-pointer"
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
          </div>
        </div>

        <div class="ios-card rounded-ios-lg p-4">
          <div
            class="flex items-center gap-3 pb-3 border-b border-ios-separator mb-4"
          >
            <svg
              class="w-5 h-5 text-ios-blue"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
            <h3 class="text-lg font-semibold text-ios-text-primary">内容</h3>
          </div>

          <div class="space-y-2">
            <label class="block text-sm font-medium text-ios-text-secondary"
              >正文</label
            >
            <textarea
              v-model="formData.content"
              rows="8"
              placeholder="写下你的想法..."
              class="ios-input w-full resize-none scrollbar-ios leading-relaxed"
              required
            ></textarea>
          </div>
        </div>

        <div class="ios-card rounded-ios-lg p-4">
          <div
            class="flex items-center gap-3 pb-3 border-b border-ios-separator mb-4"
          >
            <svg
              class="w-5 h-5 text-ios-blue"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <h3 class="text-lg font-semibold text-ios-text-primary">
              图片（可选）
            </h3>
          </div>

          <div
            @click="triggerFileInput"
            @drop.prevent="handleDrop"
            @dragover.prevent
            class="border-2 border-dashed border-ios-gray-400 rounded-ios p-8 text-center cursor-pointer active:border-ios-blue active:bg-ios-blue/5 transition-all"
          >
            <input
              ref="fileInput"
              type="file"
              accept="image/*"
              multiple
              @change="handleFileSelect"
              class="hidden"
            />
            <div
              class="w-16 h-16 mx-auto mb-4 bg-ios-bg-tertiary rounded-2xl flex items-center justify-center"
            >
              <svg
                class="w-8 h-8 text-ios-text-secondary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <p class="text-ios-text-secondary font-medium mb-1">
              点击或拖拽上传图片
            </p>
            <p class="text-ios-text-tertiary text-sm">
              支持 JPEG、PNG、GIF、WebP 格式，最大 10MB
            </p>
          </div>

          <div
            v-if="previewImages.length > 0"
            class="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4"
          >
            <div
              v-for="(img, index) in previewImages"
              :key="index"
              class="relative aspect-square rounded-ios overflow-hidden"
            >
              <img :src="img.preview" class="w-full h-full object-cover" />
              <div
                class="absolute inset-0 bg-black/50 flex items-center justify-center"
              >
                <button
                  @click="removeImage(index)"
                  class="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-ios active:scale-95 transition-transform"
                >
                  <svg
                    class="w-5 h-5 text-ios-gray-700"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="flex justify-end gap-3 pt-2">
          <button
            type="submit"
            :disabled="submitting"
            class="ios-button-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg
              v-if="submitting"
              class="w-5 h-5 animate-spin"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
              ></circle>
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            <svg
              v-else
              class="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M5 13l4 4L19 7"
              />
            </svg>
            {{ submitting ? "保存中..." : "保存" }}
          </button>
        </div>
      </form>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { entriesApi, uploadApi } from "@/api/entries";

const router = useRouter();
const fileInput = ref(null);

const formData = ref({
  date: "",
  title: "",
  content: "",
  type: "note",
  mood: "neutral",
});

const previewImages = ref([]);
const uploadingImages = ref([]);
const submitting = ref(false);

onMounted(() => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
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
  files.forEach((file) => {
    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        previewImages.value.push({
          file,
          preview: e.target.result,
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
      console.error("Failed to upload image:", error);
    }
  }

  return uploadedPaths;
};

const handleSubmit = async () => {
  try {
    submitting.value = true;

    const images = await uploadImages();

    const payload = {
      ...formData.value,
      images,
    };

    console.log("Submitting payload:", payload);
    await entriesApi.create(payload);

    router.push("/");
  } catch (error) {
    console.error("Failed to create entry:", error);
    alert("保存失败，请重试");
  } finally {
    submitting.value = false;
  }
};

const goBack = () => {
  router.push("/");
};
</script>
