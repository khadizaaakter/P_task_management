<template>
  <MainLayout>
    <!-- Loading Skeleton -->
    <a-skeleton v-if="onLoading" active />

    <!-- Page Title -->
    <h2 class="text-2xl font-bold text-primary mb-6">Operator & Manager Overview</h2>
    <!-- Cards Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <!-- Operator List Card -->
      <div>
        <div
          class="bg-white border shadow-md hover:shadow-lg transition-shadow duration-300 rounded-md p-4"
        >
          <!-- Header -->
          <h3 class="text-lg font-semibold text-gray-800 mb-4">Operator List</h3>
          <!-- Table -->
          <div class="overflow-x-auto">
            <table class="w-full border-collapse text-sm">
              <thead>
                <tr class="bg-blue-50 text-gray-800">
                  <th class="px-4 py-2 text-left border-b">Name</th>
                  <th class="px-4 py-2 text-left border-b">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="(data, index) in allOperatorList"
                  :key="index"
                  class="hover:bg-blue-50 transition-colors duration-200"
                >
                  <td class="px-4 py-2 border-b">{{ data?.name }}</td>
                  <td class="px-4 py-2 border-b w-4">
                    <a-tag
                      :color="data.status === 'Working' ? 'green' : 'red' "
                      class="capitalize"
                      >{{data?.status}}</a-tag
                    >
                  </td>
                </tr>
                <tr v-if="!allOperatorList.length">
                  <td colspan="2" class="text-center text-gray-400 py-3">
                    No operator data found
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Manager List Card -->
      <div>
        <div
          class="bg-white border shadow-md hover:shadow-lg transition-shadow duration-300 rounded-md p-4"
        >
          <!-- Header -->
          <h3 class="text-lg font-semibold text-gray-800 mb-4">Manager List</h3>

          <!-- Table -->
          <div class="overflow-x-auto">
            <table class="w-full border-collapse text-sm">
              <thead>
                <tr class="bg-green-50 text-gray-800">
                  <th class="px-4 py-2 text-left border-b">Name</th>
                  <th class="px-4 py-2 text-right border-b whitespace-nowrap">
                    Assigned
                  </th>
                  <th class="px-4 py-2 text-right border-b whitespace-nowrap">
                    Accepted
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="(data, index) in allMangerList"
                  :key="index"
                  class="hover:bg-green-50 transition-colors duration-200"
                >
                  <td class="px-4 py-2 border-b">{{ data?.name }}</td>
                  <td class="px-4 py-2 border-b text-right">{{ data?.assigned }}</td>
                  <td class="px-4 py-2 border-b text-right">{{ data?.completed }}</td>
                </tr>
                <tr v-if="!allMangerList.length">
                  <td colspan="3" class="text-center text-gray-400 py-3">
                    No manager data found
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </MainLayout>
</template>

<script setup>
import MainLayout from "@/components/layouts/mainLayout.vue";
import axios from "axios";
import { onMounted, ref } from "vue";
import { apiBase, getToken } from "@/config";

const onLoading = ref(false);
const allOperatorList = ref([]);
const allMangerList = ref([]);

const fetchOperatorList = async () => {
  onLoading.value = true;
  try {
    const res = await axios.get(`${apiBase}/operator_overview`, getToken());
    allOperatorList.value = res?.data?.Overview;
  } catch (err) {
    console.error(err);
  } finally {
    onLoading.value = false;
  }
};

const fetchMangerList = async () => {
  onLoading.value = true;
  try {
    const res = await axios.get(`${apiBase}/manager_overview`, getToken());
    allMangerList.value = res?.data?.Overview;

    console.log(allMangerList.value);
  } catch (err) {
    console.error(err);
  } finally {
    onLoading.value = false;
  }
};

onMounted(async () => {
  await fetchOperatorList();
  await fetchMangerList();
});
</script>

<style scoped>
.anticon svg {
  fill: #000 !important;
  opacity: 0.5;
}

table {
  width: 100%;
  border-spacing: 0;
  background: white;
}

th,
td {
  font-size: 0.95rem;
}

tr:last-child td {
  border-bottom: none;
}
</style>
