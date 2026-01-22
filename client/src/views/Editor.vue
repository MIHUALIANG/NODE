<template>
  <div class="editor-view">
    <div class="max-w-5xl mx-auto">
      <header class="mb-6">
        <div class="flex items-center justify-between">
          <button
            @click="goBack"
            class="flex items-center gap-2 text-text-secondary hover:text-text-main transition-colors"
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
                stroke-width="1.5"
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back
          </button>
          <h1
            class="text-title font-semibold text-text-main"
            style="text-transform: uppercase"
          >
            + New Entry
          </h1>
          <div class="w-16"></div>
        </div>
      </header>

      <div class="scrollable-content">
        <form @submit.prevent="handleSubmit" class="space-y-6">
          <div class="finance-card p-6">
            <div class="flex items-center gap-3 mb-6">
              <div
                class="w-10 h-10 rounded-xl bg-primary-blue/10 flex items-center justify-center"
              >
                <svg
                  class="w-5 h-5 text-primary-blue"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 class="text-title font-semibold text-text-main">
                Basic Information
              </h3>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="space-y-2">
                <label
                  class="block text-caption text-text-secondary font-medium"
                >
                  Date
                </label>
                <input
                  v-model="formData.date"
                  type="date"
                  class="finance-input w-full"
                  required
                />
              </div>

              <div class="space-y-2">
                <label
                  class="block text-caption text-text-secondary font-medium"
                >
                  Type
                </label>
                <select
                  v-model="formData.type"
                  class="finance-input w-full appearance-none cursor-pointer"
                >
                  <option value="note">Note</option>
                  <option value="thought">Thought</option>
                  <option value="mood">Mood</option>
                  <option value="idea">Idea</option>
                </select>
              </div>

              <div class="space-y-2 md:col-span-2">
                <label
                  class="block text-caption text-text-secondary font-medium"
                >
                  Title (Optional)
                </label>
                <input
                  v-model="formData.title"
                  type="text"
                  placeholder="Give your entry a title..."
                  class="finance-input w-full"
                />
              </div>

              <div class="space-y-2 md:col-span-2">
                <label
                  class="block text-caption text-text-secondary font-medium"
                >
                  Mood
                </label>
                <select
                  v-model="formData.mood"
                  class="finance-input w-full appearance-none cursor-pointer"
                >
                  <option value="happy">Happy</option>
                  <option value="calm">Calm</option>
                  <option value="sad">Sad</option>
                  <option value="tired">Tired</option>
                  <option value="neutral">Neutral</option>
                </select>
              </div>
            </div>
          </div>

          <div class="finance-card p-6">
            <div class="flex items-center gap-3 mb-6">
              <div
                class="w-10 h-10 rounded-xl bg-primary-blue/10 flex items-center justify-center"
              >
                <svg
                  class="w-5 h-5 text-primary-blue"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  />
                </svg>
              </div>
              <h3 class="text-title font-semibold text-text-main">Content</h3>
            </div>

            <div class="space-y-2">
              <label class="block text-caption text-text-secondary font-medium">
                Body
              </label>
              <textarea
                v-model="formData.content"
                rows="8"
                placeholder="Write down your thoughts..."
                class="finance-input w-full resize-none scrollbar-finance leading-relaxed"
                required
              ></textarea>
            </div>
          </div>

          <div class="finance-card p-6">
            <div class="flex items-center gap-3 mb-6">
              <div
                class="w-10 h-10 rounded-xl bg-primary-blue/10 flex items-center justify-center"
              >
                <svg
                  class="w-5 h-5 text-primary-blue"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 class="text-title font-semibold text-text-main">
                Images (Optional)
              </h3>
            </div>

            <div
              @click="triggerFileInput"
              @drop.prevent="handleDrop"
              @dragover.prevent
              class="border-2 border-dashed border-border-light rounded-card p-8 text-center cursor-pointer hover:border-primary-blue hover:bg-primary-blue/5 transition-all"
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
                class="w-16 h-16 mx-auto mb-4 bg-bg-main rounded-2xl flex items-center justify-center"
              >
                <svg
                  class="w-8 h-8 text-text-tertiary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <p class="text-body text-text-secondary font-medium mb-1">
                Click or drag to upload images
              </p>
              <p class="text-caption text-text-tertiary">
                Supports JPEG, PNG, GIF, WebP formats, max 10MB
              </p>
            </div>

            <div
              v-if="previewImages.length > 0"
              class="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4"
            >
              <div
                v-for="(img, index) in previewImages"
                :key="index"
                class="relative aspect-square rounded-card overflow-hidden finance-card"
              >
                <img :src="img.preview" class="w-full h-full object-cover" />
                <div
                  class="absolute inset-0 bg-black/50 flex items-center justify-center"
                >
                  <button
                    @click="removeImage(index)"
                    class="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-card active:scale-95 transition-transform"
                  >
                    <svg
                      class="w-5 h-5 text-text-secondary"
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

          <div class="flex justify-center gap-3">
            <button
              type="submit"
              :disabled="submitting"
              class="finance-button-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed mb-8"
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
              {{ submitting ? "Saving..." : "Save" }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <div
      v-if="showConfetti"
      class="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
    >
      <div
        class="w-150 h-150 flex items-center justify-center"
        ref="confettiContainer"
      ></div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from "vue";
import { useRouter } from "vue-router";
import { entriesApi, uploadApi } from "@/api/entries";
import lottie from "lottie-web";

const router = useRouter();
const fileInput = ref(null);
const confettiContainer = ref(null);
const showConfetti = ref(false);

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

    playConfetti();
    resetForm();
  } catch (error) {
    console.error("Failed to create entry:", error);
    alert("Save failed, please try again");
  } finally {
    submitting.value = false;
  }
};

const resetForm = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  formData.value = {
    date: `${year}-${month}-${day}`,
    title: "",
    content: "",
    type: "note",
    mood: "neutral",
  };
  previewImages.value = [];
};

const playConfetti = () => {
  showConfetti.value = true;

  nextTick(() => {
    if (confettiContainer.value) {
      const animation = lottie.loadAnimation({
        container: confettiContainer.value,
        renderer: "svg",
        loop: false,
        autoplay: true,
        path: "/Confetti.json",
      });

      animation.addEventListener("complete", () => {
        animation.destroy();
        setTimeout(() => {
          showConfetti.value = false;
        }, 500);
      });
    }
  });
};

const goBack = () => {
  router.push("/");
};
</script>

<style>
.editor-view {
  height: 100vh;
  overflow: hidden;
}

.scrollable-content {
  height: calc(100vh - 80px);
  margin-top: 80px;
  overflow-y: auto;
  padding: 0 40px;
  overflow-x: hidden;
}

.scrollable-content::-webkit-scrollbar {
  width: 8px;
}

.scrollable-content::-webkit-scrollbar-track {
  background: transparent;
}

.scrollable-content::-webkit-scrollbar-thumb {
  background: #e8e8e8;
  border-radius: 4px;
}

.scrollable-content::-webkit-scrollbar-thumb:hover {
  background: #d1d1d1;
}
</style>
