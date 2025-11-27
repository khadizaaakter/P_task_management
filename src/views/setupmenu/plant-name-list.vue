<template>
  <MainLayout>
    <div class="flex justify-between items-center">
      <!-- Title -->
      <div class="text-2xl font-bold text-indigo-700">Machine List</div>

      <!-- Right section: search + buttons -->
      <div class="flex items-center gap-4">
        <input
          type="search"
          placeholder="Search"
          class="search_input"
          v-model="search"
          :disabled="loading"
          @input="searchEvent()"
        />
        <button
          type="button"
          class="create_btn bg-blue-600 text-white border-none"
          @click="isCreateModalOpen = true"
        >
          <i class="bi bi-person-plus pr-1"></i> Add New Plant
        </button>
        <button
          type="button"
          class="create_btn bg-gray-500 border-none text-white"
          @click="$router.go(-1)"
        >
          Back
        </button>
      </div>
    </div>

    <div class="overflow-x-auto">
      <div class="min-w-max">
        <table
          class="w-full text-sm text-center border-collapse rounded-lg overflow-hidden shadow-md"
        >
          <thead class="bg-gray-200 text-gray-700">
            <tr>
              <th class="px-4 py-2 border border-gray-300 ">Plant\Location</th>
              <th class="px-4 py-2 border border-gray-300">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(data, index) in allPlantList" :key="index">
              <td class="px-4 py-2 border border-gray-300">{{data.PlantName}}</td>
              <td class="px-4 py-2 border border-gray-300"></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

        <a-modal
      v-model:open="isCreateModalOpen"
      title="New Machine"
      width="600px"
      :footer="false"
    >
      <form>
        <div class="grid grid-cols-1 gap-x-4 custom-form">
          <!-- Site Name Field -->
          <a-form-item label="Plant \ Location" name="">
            <a-input class="w-full" placeholder="Enter Plant\Location" />
          </a-form-item>

          <a-form-item label="Status" name="">
            <a-select class="w-full" placeholder="Select Status">
              <a-select-option value="1">Active</a-select-option>
              <a-select-option value="0">Inactive</a-select-option>
            </a-select>
          </a-form-item>
        </div>

        <!-- @click="button" -->
        <div class="flex items-center justify-end">
          <button
            type="submit"
            class="border px-6 py-1 rounded font-semibold bg-primary text-white"
          >
            Save
          </button>
        </div>
      </form>
    </a-modal>

  </MainLayout>
</template>
<script setup>
import MainLayout from "@/components/layouts/mainLayout.vue";
import axios from "axios";
import { onMounted, ref } from "vue";
import { apiBase, getToken } from "@/config";

const search = ref();
const allPlantList = ref([]);
const isCreateModalOpen=ref(false);

const fetchPlantList = async () => {
  try {
    const res = await axios.get(`${apiBase}/plants`, getToken());
    allPlantList.value=res?.data?.data;
  } catch (err) {
    
  }
};

onMounted(async () =>{
  await fetchPlantList();
})

</script>
<style></style>
