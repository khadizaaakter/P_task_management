<template>
  <MainLayout>
    <div class="flex justify-between items-center mb-4">
      <div class="text-2xl font-bold text-indigo-700">Machine List</div>
      <div class="flex items-center gap-4">
        <input
          type="search"
          placeholder="Search"
          class="search_input"
          v-model="search"
          @input="searchEvent()"
        />
        <button
          type="button"
          class="create_btn bg-blue-600 text-white border-none"
          @click="modal_create_open = true"
        >
          <i class="bi bi-person-plus pr-1"></i> Add Machine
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
              <th class="px-4 py-2 border border-gray-300">Machine Name</th>
              <th class="px-4 py-2 border border-gray-300">Location</th>
              <th class="px-4 py-2 border border-gray-300">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(data, index) in allMachineList" :key="index">
              <td class="px-4 py-2 border border-gray-300">{{ data?.ID }}</td>
              <td class="px-4 py-2 border border-gray-300">{{ data?.MachineName }}</td>
              <td class="px-4 py-2 border border-gray-300">
                {{ data?.plants?.PlantName }}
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
                    @confirm="deleteData(data?.ID)"
                    title="Are you sure?"
                    ok-text="Yes"
                    cancel-text="No"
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

    <a-modal
      v-model:open="modal_create_open"
      title="Add Machine"
      :footer="null"
      centered
      class="text-black"
      @cancel="resetForm"
    >
      <form @submit.prevent="createMachine">
        <div class="grid grid-cols-1 gap-y-4 text-black">
          <a-form-item
            label="Machine Name"
            name="MachineName"
            :rules="[{ required: false, message: 'Please enter Machine Name' }]"
          >
            <a-input
              v-model:value="formData.MachineName"
              placeholder="Enter Machine Name"
              class="w-full py-2 text-black placeholder-gray-500"
              allow-clear
            />
          </a-form-item>

          <a-form-item
            label="Location"
            name="PlantID"
            :rules="[{ required: false, message: 'Please select Location' }]"
          >
            <a-select
              v-model:value="formData.PlantID"
              placeholder="Select Location"
              class="w-full text-black"
              show-search
              allow-clear
            >
              <a-select-option
                v-for="plant in allPlantList"
                :key="plant.ID"
                :value="plant.ID"
              >
                {{ plant.PlantName }}
              </a-select-option>
            </a-select>
          </a-form-item>

          <a-form-item label="Status" name="Active" :rules="[{ required: false }]">
            <a-select
              v-model:value="formData.Active"
              placeholder="Select Status"
              class="w-full text-black"
              allow-clear
            >
              <a-select-option value="Y" class="text-black">Active</a-select-option>
              <a-select-option value="N" class="text-black">Inactive</a-select-option>
            </a-select>
          </a-form-item>
        </div>

        <div class="flex items-center justify-end mt-6">
          <button
            type="submit"
            class="px-6 py-2 rounded bg-blue-600 hover:bg-blue-700 text-white font-medium transition"
            :disabled="isCreating"
          >
            {{ isCreating ? "Saving..." : "Submit" }}
          </button>
        </div>
      </form>
    </a-modal>

    <a-modal
      v-model:open="edit_modal_open"
      title="Edit Machine"
      :footer="null"
      centered
      class="text-black"
      @cancel="resetForm"
    >
      <form @submit.prevent="updateMachine">
        <div class="grid grid-cols-1 gap-y-4 text-black">
          <a-form-item
            label="Machine Name"
            name="MachineName"
            :rules="[{ required: false, message: 'Please enter Machine Name' }]"
          >
            <a-input
              v-model:value="formData.MachineName"
              placeholder="Enter Machine Name"
              class="w-full py-2 text-black placeholder-gray-500"
              allow-clear
            />
          </a-form-item>

          <a-form-item
            label="Location"
            name="PlantID"
            :rules="[{ required: false, message: 'Please select Location' }]"
          >
            <a-select
              v-model:value="formData.PlantID"
              placeholder="Select Location"
              class="w-full text-black"
              show-search
              allow-clear
            >
              <a-select-option
                v-for="plant in allPlantList"
                :key="plant.ID"
                :value="plant.ID"
              >
                {{ plant.PlantName }}
              </a-select-option>
            </a-select>
          </a-form-item>

          <a-form-item label="Status" name="Active" :rules="[{ required: false }]">
            <a-select
              v-model:value="formData.Active"
              placeholder="Select Status"
              class="w-full text-black"
              allow-clear
            >
              <a-select-option value="Y" class="text-black">Active</a-select-option>
              <a-select-option value="N" class="text-black">Inactive</a-select-option>
            </a-select>
          </a-form-item>
        </div>

        <div class="flex items-center justify-end mt-6">
          <button
            type="submit"
            class="px-6 py-2 rounded bg-blue-600 hover:bg-blue-700 text-white font-medium transition"
            :disabled="isCreating"
          >
            {{ isCreating ? "Updating..." : "Update" }}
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
          fetchMachine();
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
const isCreating = ref(false);

const allMachineList = ref([]);
const allPlantList = ref([]);
const edit_modal_open = ref(false);
const machineIdToEdit = ref(null);

const initialFormData = {
  MachineName: "",
  PlantID: "",
  Active: "Y",
};

const formData = ref({ ...initialFormData });

const resetForm = () => {
  formData.value = { ...initialFormData };
  machineIdToEdit.value = null;
};

const fetchMachine = async () => {
  loading.value = true;
  try {
    const res = await axios.get(
      `${apiBase}/machinesname?page=${page.value}&per_page=${per_page.value}&search=${search.value}`,
      getToken()
    );
    allMachineList.value = res?.data?.data;
    total.value = res?.data?.total;
    page.value = res?.data?.current_page;
    per_page.value = res?.data?.per_page;
  } catch (error) {
    console.error("Error:", error);
  }
};

const fetchPlant = async () => {
  try {
    const res = await axios.get(`${apiBase}/plants`, getToken());
    allPlantList.value = res?.data?.data;
  } catch (error) {
    console.error("error:", error);
  }
};

// create form
const createMachine = async () => {
  isCreating.value = true;
  try {
    const res = await axios.post(`${apiBase}/machinesname`, formData.value, getToken());
    showNotification("success", res.data.message);
    modal_create_open.value = false;
    resetForm();
    page.value = 1;
    await fetchMachine();
  } catch (error) {
    console.error(error);
    showNotification("error", error.response?.data?.message);
  }
};

// edit idwise
const idwise = async (id) => {
  try {
    const res = await axios.get(`${apiBase}/machinesname/${id}`, getToken());
    const machineData = res?.data?.data || res?.data;
    if (!machineData) {
      showNotification("error", "Machine data not found.");
      return;
    }
    machineIdToEdit.value = id;
    formData.value = {
      MachineName: machineData.MachineName,
      PlantID: machineData.PlantID,
      Active: machineData.Active,
    };
    edit_modal_open.value = true;
  } catch (error) {
    showNotification("error");
  }
};

// update
const updateMachine = async () => {
  isCreating.value = true;
  try {
    const res = await axios.put(
      `${apiBase}/machinesname/${machineIdToEdit.value}`,
      formData.value,
      getToken()
    );
    showNotification("success", res.data.message);
    edit_modal_open.value = false;
    resetForm();
    await fetchMachine();
  } catch (error) {
    showNotification("error", error.response?.data?.message);
  }
};

//delete
const deleteData = async (id) => {
  try {
    const res = await axios.delete(`${apiBase}/machinesname/${id}`, getToken());
    showNotification("success", res.data.message);
  } catch (error) {}
};

const searchEvent = () => {
  page.value = 1;
  fetchMachine();
};

onMounted(async () => {
  await fetchMachine();
  await fetchPlant();
});
</script>

<style>
.ant-input {
  background: transparent;
  color: #141010;
}
</style>
