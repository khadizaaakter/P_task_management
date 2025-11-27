<template>
  <MainLayout>
    <div class="text-4xl py-4 font-bold text-indigo-700 text-center">
      Maintenance data
    </div>
    <div class="overflow-x-auto">
      <div class="min-w-max">
        <table
          class="w-full text-sm text-center border-collapse rounded-lg overflow-hidden shadow-md"
        >
          <thead class="bg-gray-200 text-gray-700">
            <tr>
              <th class="px-4 py-2 border border-gray-300">Done Date</th>
              <th class="px-4 py-2 border border-gray-300">Operator Name</th>
              <th class="px-4 py-2 border border-gray-300">Plant Name</th>
              <!-- <th class="px-4 py-2 border border-gray-300">Machine Type</th> -->
              <th class="px-4 py-2 border border-gray-300">Maintenance Type</th>
              <th class="px-4 py-2 border border-gray-300">Problem Description</th>
              <th class="px-4 py-2 border border-gray-300">Machine Name</th>
              <th class="px-4 py-2 border border-gray-300">Machine ID</th>
              <th class="px-4 py-2 border border-gray-300">Assigned By</th>
              <!-- <th class="px-4 py-2 border border-gray-300">Manpower</th> -->
              <th class="px-4 py-2 border border-gray-300">Start Time</th>
              <th class="px-4 py-2 border border-gray-300">End Time</th>
              <th class="px-4 py-2 border border-gray-300">Duration</th>
              <th class="px-4 py-2 border border-gray-300">Man Hour</th>
              <th class="px-4 py-2 border border-gray-300">Work Description</th>
            </tr>
          </thead>
          <tbody>
            <!-- Skeleton loading state -->
            <template v-if="isLoading">
              <tr
                v-for="i in 5"
                :key="'skeleton-' + i"
                class="hover:bg-gray-100 even:bg-white odd:bg-gray-50"
              >
                <td
                  v-for="j in 15"
                  :key="'cell-' + i + '-' + j"
                  class="px-4 py-2 border border-gray-300"
                >
                  <div class="h-6 bg-gray-200 rounded animate-pulse"></div>
                </td>
              </tr>
            </template>

            <!-- Actual data -->
            <template v-else>
              <tr
                v-for="(row, index) in maintenanceData"
                :key="index"
                class="hover:bg-gray-100 even:bg-white odd:bg-gray-50"
              >
                <td class="px-4 py-2 border border-gray-300">
                  {{ row.DoneDate.split(" ")[0] }}
                </td>
                <td class="px-4 py-2 border border-gray-300">{{ row.AssignedTo }}</td>
                <td class="px-4 py-2 border border-gray-300">{{ row.PlantName }}</td>
                <!-- <td class="px-4 py-2 border border-gray-300">{{}}</td> -->
                <td class="px-4 py-2 border border-gray-300">
                  {{ row.MaintenanceType }}
                </td>
                <td class="px-4 py-2 border border-gray-300">{{ row.Description }}</td>
                <td class="px-4 py-2 border border-gray-300">{{ row.MachineName }}</td>
                <td class="px-4 py-2 border border-gray-300">{{ row.MachineID }}</td>
                <td class="px-4 py-2 border border-gray-300">
                  {{ row.UserName ?? "-" }}
                </td>
                <!-- <td class="px-4 py-2 border border-gray-300">{{ row.NoofManpower }}</td> -->
                <td class="px-4 py-2 border border-gray-300">
                  {{ formatDate(row.StartTime) }}
                </td>
                <td class="px-4 py-2 border border-gray-300">
                  {{ formatDate(row.EndTime) }}
                </td>
                <td class="px-4 py-2 border border-gray-300">
                  {{ formatDuration(row.Duration) }}
                </td>
                <td class="px-4 py-2 border border-gray-300">{{ row.ManHour }}</td>
                <td class="px-4 py-2 border border-gray-300">
                  {{ row.WorkDescription }}
                </td>
              </tr>
            </template>
          </tbody>
        </table>
      </div>
    </div>
  </MainLayout>
</template>

<script setup>
import MainLayout from "@/components/layouts/mainLayout.vue";
import axios from "axios";
import { onMounted, ref } from "vue";
import { apiBase, getToken } from "@/config";

// States
const isLoading = ref(true);
const maintenanceData = ref([]);

// Fetch data from API
const fetchData = async () => {
  try {
    const response = await axios.get(`${apiBase}/task-report`, getToken());
    if (response?.status) {
      maintenanceData.value = response?.data?.data?.sort(
        (a, b) => new Date(b.DoneDate) - new Date(a.DoneDate)
      );
    }
  } catch (error) {
    maintenanceData.value = [];
  } finally {
    isLoading.value = false;
  }
};

function formatDate(datetimeStr) {
  const date = new Date(datetimeStr);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const ampm = hours >= 12 ? "pm" : "am";
  hours = hours % 12;
  hours = hours ? hours : 12; // the hour '0' should be '12'
  return `${year}-${month}-${day}, ${hours}:${minutes} ${ampm}`;
}

//  Format duration function
function formatDuration(duration) {
  if (!duration) return "-";

  // Convert all forms of m/min/mins → "min"
  duration = duration.replace(/mins?/gi, "m").replace(/\bm\b/gi, "m");

  // Add spaces between units if missing (e.g., "0d6h7min" → "0d 6h 7min")
  duration = duration.replace(/(\d+)([dhmin]+)/g, "$1$2 ").trim();

  //Split by any spaces (multiple or single)
  const parts = duration.split(/\s+/);

  //Remove any parts that start with "0"
  const filtered = parts.filter((part) => !/^0[d,h,min]/.test(part));

  //Join remaining parts or show "0min" if all zero
  return filtered.join(" ") || "0m";
}

onMounted(() => {
  fetchData();
});
</script>
