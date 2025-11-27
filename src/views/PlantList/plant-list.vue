<template>
  <MainLayout>
    <div class="flex justify-between items-center">
      <div class="text-2xl font-bold text-indigo-700">Plant List</div>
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
          @click="modal_create_open = true"
        >
          <i class="bi bi-person-plus pr-1"></i> Add Plant
        </button>
        <button
          type="button"
          class="create_btn bg-gray-500 border-none"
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
              <th class="px-4 py-2 border border-gray-300">ID</th>
              <th class="px-4 py-2 border border-gray-300">Plant Name</th>
              <th class="px-4 py-2 border border-gray-300">Active</th>
              <th class="px-4 py-2 border border-gray-300">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(data, index) in allPlantList" :key="index">
              <td class="px-4 py-2 border border-gray-300">{{ data.ID }}</td>
              <td class="px-4 py-2 border border-gray-300">{{ data.PlantName }}</td>
              <td class="px-4 py-2 border border-gray-300">
                <span
                  :class="
                    data.Active === 'Y' ? 'text-green-600 ' : 'text-red-600 font-semibold'
                  "
                  >{{ data.Active === "Y" ? "Active" : "Inactive" }}</span
                >
              </td>
              <td class="px-4 border text-center w-8">
                <div class="flex justify-center gap-x-3">
                  <button
                    @click="idwise(data.ID)"
                    type="button"
                    class="px-2 py-1 bg-secondary text-white rounded-md hover:bg-primary"
                  >
                    <i class="bi bi-pencil"></i>
                  </button>

                  <a-popconfirm
                    title="Are you sure?"
                    ok-text="Yes"
                    cancel-text="No"
                    @confirm="deleteData(data.ID)"
                  >
                    <button
                      type="button"
                      class="px-2 py-1 bg-danger text-white rounded-md hover:bg-dangerDark"
                    >
                      <i class="bi bi-trash3"></i>
                    </button>
                  </a-popconfirm>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- create modal -->
    <a-modal v-model:open="modal_create_open" :footer="null" title="Plant">
      <form @submit.prevent="createPlant">
        <div class="grid grid-cols-1 gap-x-4 custom-form">
          <a-form-item
            label="Plant Name"
            name="plant_name"
            :rules="[{ required: false, message: 'Please give Plant Name' }]"
          >
            <a-input
              placeholder="Plant Name"
              class="w-full"
              v-model:value="formData.PlantName"
            />
          </a-form-item>

          <a-form-item
            label="Active"
            name="active"
            :rules="[{ required: false, message: 'Please give Plant Name' }]"
            class="ml-5"
          >
            <a-select placeholder="Select Status" v-model:value="formData.Active">
              <a-select-option value="Y">Active</a-select-option>
              <a-select-option value="N">Inactive</a-select-option>
            </a-select>
          </a-form-item>
        </div>

        <div class="flex items-center justify-end">
          <button
            type="submit"
            class="px-6 py-1 rounded bg-blue-600 text-white border-none"
          >
            Submit
          </button>
        </div>
      </form>
    </a-modal>

    <!-- edit modal -->
    <a-modal v-model:open="modal_edit_open" :footer="null" title="Edit Plant">
      <form @submit.prevent="editPlant">
        <div class="grid grid-cols-1 gap-x-4 custom-form">
          <a-form-item
            label="Plant Name"
            name="plant_name"
            :rules="[{ required: false, message: 'Please give Plant Name' }]"
          >
            <a-input
              placeholder="Plant Name"
              class="w-full"
              v-model:value="updateformData.PlantName"
            />
          </a-form-item>

          <a-form-item
            label="Active"
            name="active"
            :rules="[{ required: false, message: 'Please give Plant Name' }]"
            class="ml-5"
          >
            <a-select placeholder="Select Status" v-model:value="updateformData.Active">
              <a-select-option value="Y">Active</a-select-option>
              <a-select-option value="N">Inactive</a-select-option>
            </a-select>
          </a-form-item>
        </div>

        <div class="flex items-center justify-end">
          <button
            type="submit"
            class="px-6 py-1 rounded bg-blue-600 text-white border-none"
          >
            Submit
          </button>
        </div>
      </form>
    </a-modal>

    <a-pagination
      class="mt-4"
      v-model:current="page"
      :page-size="per_page"
      :total="total"
      :show-size-changer="false"
      :show-total="(total) => `Total ${total} items`"
      @change="
        (pageNo) => {
          page = pageNo;
          fetchPlant();
        }
      "
      v-if="total > per_page"
    />
  </MainLayout>
</template>
<script setup>
import MainLayout from "@/components/layouts/mainLayout.vue";
import { apiBase, getToken } from "@/config";
import { ref, onMounted } from "vue";
import axios from "axios";
import { showNotification } from "@/utilities/notification";

const loading = ref(false);
const search = ref("");
const per_page = ref(10);
const page = ref(1);
const total = ref(0);
const modal_create_open = ref(false);
const editID = ref("");

const allPlantList = ref([]);

const fetchPlant = async () => {
  try {
    const res = await axios.get(
      `${apiBase}/plants?page=${page.value}&per_page=${per_page.value}&search=${search.value}`,
      getToken()
    );
    allPlantList.value = res?.data?.data;
    total.value = res?.data?.total;
    page.value = res?.data?.current_page;
    per_page.value = res?.data?.per_page;
  } catch (error) {}
};

//create plant
const formData = ref({
  PlantName: "",
  Active: "Y",
});
const updateformData = ref({
  PlantName: "",
  Active: "Y",
});

const createPlant = async () => {
  try {
    const res = await axios.post(`${apiBase}/plants`, formData.value, getToken());
    plantlists.value = res?.data?.data;
    console.log(plantlists.value);
  } catch (error) {}
};

// idwise
const modal_edit_open = ref(false);

const idwise = async (id) => {
  try {
    const res = await axios.get(`${apiBase}/plants/${id}`, getToken());
    updateformData.value = {
      PlantName: res?.data?.PlantName,
      Active: res?.data?.Active,
    };
    editID.value = id;
    modal_edit_open.value = true;
  } catch (error) {
    console.error("Error", error.response?.data || error);
  }
};

const editPlant = async () => {
  const finalformData = {
    PlantName: updateformData.value.PlantName,
    Active: updateformData.value.Active,
  };
  try {
    const res = await axios.put(
      `${apiBase}/plants/${editID.value}`,
      finalformData,
      getToken()
    );
    showNotification("success", res?.data?.message);
    modal_edit_open.value = false;
    await fetchPlant();
  } catch (error) {
    console.error("Error", error);
  }
};

const deleteData = async (id) => {
  try {
    const res = await axios.delete(`${apiBase}/plants/${id}`, getToken());
    showNotification("success", res.data.message);
  } catch (error) {}
};

const searchEvent = () => {
  page.value = 1;
  fetchPlant();
};

onMounted(async () => {
  await fetchPlant();
});
</script>
<style></style>
