<template>
  <MainLayout>
    <!-- Header -->
    <div class="md:flex items-center justify-between gap-4 flex-wrap">
      <!-- Title -->
      <div class="grow">
        <h1 class="title">All List</h1>
      </div>

      <!-- period filter -->
      <!-- <a-date-picker
        picker="month"
        class="mb-2"
        v-model:value="dateRangeFilter"
        @change="onPeriodChange"
      /> -->

      <!-- Machine selector -->
      <a-select
        v-model:value="machinetypeFilter"
        ref="select"
        style="width: 180px"
        class="flex items-center mb-2"
        placeholder="Select Machine Type"
        allow-clear
        @change="
          (val) => {
            machinetypeFilter = val;
            val === null ? fetchData() : fetchData(val);
          }
        "
      >
        <!-- <a-select-option value="All">All</a-select-option> -->
        <a-select-option value="Process">Process Machine</a-select-option>
        <a-select-option value="Utility">Utility Machine</a-select-option>
      </a-select>

      <!-- Search + Add button group -->
      <div class="flex items-center gap-3">
        <input
          type="search"
          placeholder="Search by Plant"
          class="search_input"
          v-model="search"
          @input="searchEvent()"
        />

        <button type="button" class="create_btn" @click="modal_create_open = true">
          <i class="bi bi-plus-lg"></i> Add New
        </button>
      </div>
    </div>

    <!-- Table -->
    <div class="c_table">
      <table>
        <thead>
          <tr>
            <th>Preiod</th>
            <th>Plant</th>
            <th>Machine Type</th>
            <th>Working Hour</th>
            <th>No of Days</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(data, index) in fetchDataTable" :key="index">
            <td>{{ data?.Period }}</td>
            <td>{{ data?.PlantName }}</td>
            <td>{{ data?.MachineTypeName }}</td>
            <td>{{ data?.WorkingHour }}</td>
            <td>{{ data?.NoOfDays }}</td>

            <td class="w-10">
              <button
                type="button"
                class="table_edit_btn mr-2"
                title="Edit"
                @click="idwise(data?.id)"
              >
                <i class="bi bi-pencil"></i>
              </button>
              <!-- <a-popconfirm
                title="Are you sure?"
                ok-text="Yes"
                cancel-text="No"
                @confirm="deleteData(data.id)"
              >
                <button type="button" class="table_del_btn mr-2">
                  <i class="bi bi-trash3"></i>
                </button>
              </a-popconfirm> -->
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!--create Modal -->
    <a-modal
      v-model:open="modal_create_open"
      title="Create New Machine History"
      :footer="false"
      centered
      destroy-on-close
    >
      <template #closeIcon>
        <span class="text-danger text-xl">❌</span>
      </template>

      <form @submit.prevent="createAllData" class="mt-4">
        <div class="grid grid-cols-12 gap-2">
          <div class="col-span-2">
            <label class="block">Plant <span class="text-red-600">*</span></label>
          </div>
          <div class="col-span-10">
            <select class="text_input" required v-model="formCreate.PlantID">
              <option value="">Select Plant</option>
              <template v-for="(plant, index) in plantList" :key="index">
                <option :value="plant.ID">{{ plant.PlantName }}</option>
              </template>
            </select>
          </div>

          <div class="col-span-2">
            <label class="block">Machine Type <span class="text-red-600">*</span></label>
          </div>
          <div class="col-span-10">
            <select class="text_input" required v-model="formCreate.MachineTypeID">
              <option value="">Select Machine type</option>
              <template v-for="(machine, index) in machineTypeList" :key="index">
                <option :value="machine.MachineTypeID">{{ machine.MachineType }}</option>
              </template>
            </select>
          </div>

          <div class="col-span-2">
            <label class="block">Working Hour <span class="text-red-600">*</span></label>
          </div>
          <div class="col-span-10">
            <input
              type="number"
              step="0.01"
              placeholder="Enter Working Hour"
              class="text_input"
              required
              v-model="formCreate.WorkingHour"
            />
          </div>
          <div class="col-span-2">
            <label class="block">No of Days <span class="text-red-600">*</span></label>
          </div>
          <div class="col-span-10">
            <input
              type="number"
              placeholder="No of Days"
              class="text_input"
              required
              v-model="formCreate.NoOfDays"
            />
          </div>
        </div>

        <div class="mt-4 text-right">
          <button type="submit" class="create_btn">Submit</button>
        </div>
      </form>
    </a-modal>

    <!-- edit Modal -->
    <a-modal
      v-model:open="edit_modal_open"
      title="Edit Machine History"
      :footer="false"
      centered
      destroy-on-close
    >
      <template #closeIcon>
        <span class="text-danger text-xl">❌</span>
      </template>

      <form @submit.prevent="editData" class="mt-4">
        <!-- Period (readonly) -->
        <div class="grid grid-cols-12 gap-2 mb-3">
          <div class="col-span-2">
            <label class="block">Period <span class="text-red-600">*</span></label>
          </div>
          <div class="col-span-10">
            <input
              type="text"
              readonly
              class="text_input bg-gray-100 pointer-events-none"
              v-model="editForm.Period"
            />
          </div>
        </div>

        <!-- Plant -->
        <div class="grid grid-cols-12 gap-2 mb-3">
          <div class="col-span-2">
            <label class="block">Plant <span class="text-red-600">*</span></label>
          </div>
          <div class="col-span-10">
            <select class="text_input" v-model="editForm.PlantID" required>
              <option value="" disabled>Select Plant</option>
              <template v-for="(plant, index) in plantList" :key="index">
                <option :value="plant.ID">{{ plant.PlantName }}</option>
              </template>
            </select>
          </div>
        </div>

        <!-- Machine Type -->
        <div class="grid grid-cols-12 gap-2 mb-3">
          <div class="col-span-2">
            <label class="block">Machine Type <span class="text-red-600">*</span></label>
          </div>
          <div class="col-span-10">
            <select class="text_input" v-model="editForm.MachineTypeID" required>
              <option value="" disabled>Select Machine Type</option>
              <template v-for="(machine, index) in machineTypeList" :key="index">
                <option :value="machine.MachineTypeID">{{ machine.MachineType }}</option>
              </template>
            </select>
          </div>
        </div>

        <!-- Working Hour -->
        <div class="grid grid-cols-12 gap-2 mb-3">
          <div class="col-span-2">
            <label class="block">Working Hour <span class="text-red-600">*</span></label>
          </div>
          <div class="col-span-10">
            <input
              type="number"
              step="any"
              class="text_input"
              placeholder="Enter Working Hour"
              v-model="editForm.WorkingHour"
              required
            />
          </div>
        </div>

        <!-- No of Days -->
        <div class="grid grid-cols-12 gap-2 mb-3">
          <div class="col-span-2">
            <label class="block">No of Days <span class="text-red-600">*</span></label>
          </div>
          <div class="col-span-10">
            <input
              type="number"
              class="text_input"
              placeholder="No of Days"
              v-model="editForm.NoOfDays"
              required
            />
          </div>
        </div>

        <div class="mt-4 text-right">
          <button type="submit" class="create_btn">Update</button>
        </div>
      </form>
    </a-modal>

    <a-pagination
      class="mt-4"
      v-model:current="current_page"
      :page-size="per_page"
      :total="total"
      :show-total="(total) => `Total ${total} items`"
      @change="
        (pageNo) => {
          current_page.value = pageNo;
          page.value = pageNo;
          fetchData();
        }
      "
    />
  </MainLayout>
</template>

<script setup>
import MainLayout from "@/components/layouts/mainLayout.vue";
import { apiBase, getToken } from "@/config";
import { ref, onMounted } from "vue";
import axios from "axios";
import { showNotification } from "@/utilities/notification";
import dayjs from "dayjs";

const onPeriodChange = ref("");
const dateRangeFilter = ref("");
const machinetypeFilter = ref([]);
const per_page = ref(10);
const current_page = ref(1);
const search = ref("");
const page = ref(1);
const total = ref(0);

const modal_create_open = ref(false);
const edit_modal_open = ref(false);

// get plant api
const plantList = ref([]);

const fetchPlant = async () => {
  try {
    const res = await axios.get(`${apiBase}/plants`, getToken());
    plantList.value = res?.data?.data;
  } catch (error) {}
};

//get machine type api
const machineTypeList = ref([]);

const fetchMachineType = async () => {
  try {
    const res = await axios.get(`${apiBase}/machinetypes`, getToken());
    machineTypeList.value = res?.data?.data;
  } catch (error) {}
};

//  fetch data for table list
const fetchDataTable = ref([]);
const fetchData = async () => {
  try {
    let baseUrl = `${apiBase}/machinehistories?page=${page.value}&per_page=${per_page.value}&plant_name=${search.value}`;

    // if (dateRangeFilter.value) {
    //   baseUrl += `&period=${period.value}`;
    // }

    if (machinetypeFilter.value) {
      baseUrl += `&machine_type_name=${machinetypeFilter.value}`;
    }
    const res = await axios.get(baseUrl, getToken());
    fetchDataTable.value = res?.data?.data?.data;
    total.value = res?.data?.data?.total;
    per_page.value = res?.data?.data?.per_page;
  } catch (error) {
    showNotification("error", error?.response?.data?.message || error?.message);
  }
};

//create machine history
const formCreate = ref({
  PlantID: "",
  MachineTypeID: "",
  WorkingHour: "",
  NoOfDays: "",
});
const createAllData = async () => {
  try {
    const res = await axios.post(
      `${apiBase}/machinehistories`,
      formCreate.value,
      getToken()
    );
    showNotification(res?.data?.success ? "success" : "error", res?.data?.message);

    if (res?.data?.success === true) {
      modal_create_open.value = false;
      formCreate.value = {
        PlantID: "",
        MachineTypeID: "",
        WorkingHour: "",
        NoOfDays: "",
      };
      await fetchData();
    }
  } catch (error) {
    showNotification("error", error?.response?.data?.message || error?.message);
  }
};

//edit
const editForm = ref({
  Period: "",
  PlantID: "",
  PlantName: "",
  MachineTypeID: "",
  MachineTypeName: "",
  WorkingHour: "",
  NoOfDays: "",
});

const selectedId = ref(null);

// idwise
const idwise = async (id) => {
  try {
    const res = await axios.get(`${apiBase}/machinehistories/${id}`, getToken());

    if (res?.data?.success === true) {
      const data = res?.data?.data;
      editForm.value = {
        Period: data?.Period,
        PlantID: data?.PlantID,
        MachineTypeID: data?.MachineTypeID,
        PlantName: data?.PlantName,
        MachineTypeName: data?.MachineTypeName,
        WorkingHour: data?.WorkingHour,
        NoOfDays: data?.NoOfDays,
      };

      selectedId.value = data?.id;
      edit_modal_open.value = true;
    }
  } catch (error) {
    showNotification("error", error?.response?.data?.message || error?.message);
  }
};

// update
const editData = async () => {
  try {
    const payload = {
      PlantID: editForm.value.PlantID,
      MachineTypeID: editForm.value.MachineTypeID,
      WorkingHour: editForm.value.WorkingHour,
      NoOfDays: editForm.value.NoOfDays,
    };
    const res = await axios.put(
      `${apiBase}/machinehistories/${selectedId.value}`,
      payload,
      getToken()
    );

    showNotification(res?.data?.success ? "success" : "error", res?.data?.message);

    if (res?.data?.success === true) {
      edit_modal_open.value = false;
      await fetchData();
    }
  } catch (error) {
    showNotification("error", error?.response?.data?.message || error?.message);
  }
};

// const onPeriodChange = (value) => {
//   if (value) {
//     dateRangeFilter.value = dayjs(value).format("YYYYMM");
//   } else {
//     dateRangeFilter.value = "";
//   }
//   page.value = 1;
//   fetchData();
// };

const searchEvent = () => {
  page.value = 1;
  fetchData();
};

onMounted(() => {
  fetchPlant();
  fetchMachineType();
  fetchData();
});
</script>

<style>
.anticon svg {
  fill: #a19696 !important;
  opacity: 0.5;
}
</style>
