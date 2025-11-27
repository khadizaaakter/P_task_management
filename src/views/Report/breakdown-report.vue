<template>
  <MainLayout>
    <div class="grow mb-3">
      <h1 class="title">% of Breakdown Monthly Data</h1>
    </div>

    <div class="overflow-x-auto">
      <table class="min-w-max w-full text-sm border border-gray-200 rounded-xl shadow-sm">
        <thead>
          <tr class="bg-gray-100 text-gray-700">
            <th class="border border-gray-200">S/N</th>
            <th class="border border-gray-200">Plant</th>
            <th class="border border-gray-200">No of M/C</th>
            <th class="border border-gray-200">Date</th>
            <th class="border border-gray-200">Avg</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th class="border border-gray-200">1</th>
            <th class="border border-gray-200">2</th>
            <th class="border border-gray-200">3</th>
            <th class="border border-gray-200">4</th>
            <th class="border border-gray-200">5</th>
          </tr>
        </tbody>
      </table>
    </div>
  </MainLayout>
</template>
<script setup>
import MainLayout from "@/components/layouts/mainLayout.vue";
</script>
<style></style>
