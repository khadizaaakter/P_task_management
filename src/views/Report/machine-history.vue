<template>
  <MainLayout>
    <div class="md:flex items-center justify-between gap-4 flex-wrap">
      <div class="grow">
        <h1 class="title">Machine History Report (Aug 2025)</h1>
      </div>
      <!-- period select -->
      <a-date-picker picker="month" class="mb-2" />
      <div class="flex items-center gap-3">
        <button type="button" class="create_btn" @click="downloadExcel">
          <i class="bi bi-download"></i> Download Excel
        </button>
      </div>
    </div>

    <div class="overflow-x-auto">
      <table class="min-w-max w-full text-sm border border-gray-200 rounded-xl shadow-sm">
        <!-- Group Header -->
        <thead>
          <tr>
            <th colspan="14" class="p-1 text-semibold">
              Process Machine
              <div>Aug-2025</div>
            </th>
          </tr>
          <tr class="bg-gray-100 text-gray-700">
            <th class="border border-gray-200"></th>
            <th class="border border-gray-200"></th>
            <th class="border border-gray-200"></th>
            <th class="border border-gray-200"></th>
            <th class="border border-gray-200"></th>
            <th class="border border-gray-200"></th>

            <th class="border border-gray-200 text-black" colspan="3">
              <div class="py-2 font-medium">Total Hour</div>
            </th>

            <th class="border border-gray-200 text-black" colspan="3">
              <div class="py-2 font-medium">Total Manhour</div>
            </th>

            <th class="border border-gray-200"></th>
          </tr>

          <!-- Sub Header -->
          <tr class="bg-white text-gray-700 items-center">
            <th class="px-4 py-3 border border-gray-200">Sl</th>
            <th class="px-4 py-3 border border-gray-200">Plant</th>
            <th class="px-4 py-3 border border-gray-200">No of M/C</th>
            <th class="px-4 py-3 border border-gray-200">No of Working Hour</th>
            <th class="px-4 py-3 border border-gray-200">No of Days</th>
            <th class="px-4 py-3 border border-gray-200">M/C Hour</th>

            <!-- total hour -->
            <th class="px-4 py-3 border border-gray-200">BM</th>
            <th class="px-4 py-3 border border-gray-200">PM</th>
            <th class="px-4 py-3 border border-gray-200">PDM</th>

            <!-- total manhour -->
            <th class="px-4 py-3 border border-gray-200">BM</th>
            <th class="px-4 py-3 border border-gray-200">PM</th>
            <th class="px-4 py-3 border border-gray-200">PDM</th>

            <th class="px-4 py-3 border border-gray-200">% Breakdown</th>
          </tr>
        </thead>

        <!-- Body -->
        <tbody>
          <tr class="hover:bg-gray-50 transition-colors text-center">
            <td class="px-4 py-3 border border-gray-200">1</td>
            <td class="px-4 py-3 border border-gray-200 text-left">2</td>
            <td class="px-4 py-3 border border-gray-200">3</td>
            <td class="px-4 py-3 border border-gray-200">4</td>
            <td class="px-4 py-3 border border-gray-200">5</td>
            <td class="px-4 py-3 border border-gray-200">6</td>

            <td class="px-4 py-3 border border-gray-200">7</td>
            <td class="px-4 py-3 border border-gray-200">8</td>
            <td class="px-4 py-3 border border-gray-200">9</td>

            <td class="px-4 py-3 border border-gray-200">10</td>
            <td class="px-4 py-3 border border-gray-200">11</td>
            <td class="px-4 py-3 border border-gray-200">12</td>

            <td class="px-4 py-3 border border-gray-200">13</td>
          </tr>
        </tbody>
      </table>
    </div>
  </MainLayout>
</template>

<script setup>
import MainLayout from "@/components/layouts/mainLayout.vue";
import axios from "axios";

// excel download function

const downloadExcel = (async) => {
  try {
    // const excelRows =
  } catch (error) {}
};
</script>
