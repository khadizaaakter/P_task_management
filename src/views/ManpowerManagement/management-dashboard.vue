<template>
  <div class="h-screen w-full flex bg-gray-100">
    <header
      class="w-20 bg-gray-800 text-white flex items-center justify-center p-4 shadow-lg z-10"
    >
      <h1 class="vertical-text text-3xl font-bold tracking-wider whitespace-nowrap">
        Manpower Management
      </h1>
    </header  >
    <main class="flex-1 flex flex-col p-6 lg:p-8 h-screen overflow-y-auto">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div
          class="bg-white border-l-8 border-green-500 rounded-lg shadow-lg p-6 flex items-center space-x-4"
        >
          <div class="p-3 bg-green-100 rounded-full">
            <svg
              class="w-8 h-8 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
              ></path>
            </svg>
          </div>

          <div>
            <div class="text-sm font-medium text-gray-500">Available Manpower</div>
            <div id="available-count" class="text-3xl font-bold text-gray-900">14</div>
          </div>
        </div>

        <div
          class="bg-white border-l-8 border-yellow-500 rounded-lg shadow-lg p-6 flex items-center space-x-4"
        >
          <div class="p-3 bg-yellow-100 rounded-full">
            <svg
              class="w-8 h-8 text-yellow-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              ></path>
            </svg>
          </div>
          <div>
            <div class="text-sm font-medium text-gray-500">Active Manpower</div>
            <div id="active-count" class="text-3xl font-bold text-gray-900">4</div>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow-lg overflow-hidden flex-1 flex flex-col">
        <div class="overflow-x-auto">
          <table class="w-full min-w-max">
            <!-- Table Header -->
            <thead class="bg-blue-600 text-white">
              <tr>
                <th class="py-3 px-4 text-left uppercase font-semibold text-sm">SL.</th>
                <th class="py-3 px-4 text-left uppercase font-semibold text-sm">
                  Description
                </th>
                <th class="py-3 px-4 text-left uppercase font-semibold text-sm">Plant</th>
                <th class="py-3 px-4 text-left uppercase font-semibold text-sm">
                  Maint. Type
                </th>
                <th class="py-3 px-4 text-left uppercase font-semibold text-sm">
                  Assigned to
                </th>
                <th class="py-3 px-4 text-left uppercase font-semibold text-sm">
                  Assigned by
                </th>
                <th class="py-3 px-4 text-left uppercase font-semibold text-sm">
                  Action
                </th>
                <th class="py-3 px-4 text-left uppercase font-semibold text-sm">Print</th>
              </tr>
            </thead>
            <!-- Table Body (will be populated by JS) -->
            <tbody id="task-table-body" class="text-gray-700">
              <tr class="border-b hover:bg-gray-50">
                <td class="py-3 px-4">1</td>
                <td class="py-3 px-4 font-medium">Turbine Inspection</td>
                <td class="py-3 px-4">Plant A</td>
                <td class="py-3 px-4">Preventive</td>
                <td class="py-3 px-4">J. Doe</td>
                <td class="py-3 px-4">Manager</td>
                <td class="py-3 px-4">
                  <button
                    data-id="1001"
                    class="start-btn flex items-center justify-center h-10 bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg text-sm"
                  >
                    START
                  </button>
                </td>
                <td class="py-3 px-4"></td>
              </tr>

              <tr class="border-b hover:bg-gray-50">
                <td class="py-3 px-4">2</td>
                <td class="py-3 px-4 font-medium">Pump Seal Replacement</td>
                <td class="py-3 px-4">Plant B</td>
                <td class="py-3 px-4">Corrective</td>
                <td class="py-3 px-4">A. Smith</td>
                <td class="py-3 px-4">Manager</td>
                <td class="py-3 px-4">
                  <button
                    data-id="1002"
                    class="start-btn flex items-center justify-center h-10 bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg text-sm"
                  >
                    START
                  </button>
                </td>
                <td class="py-3 px-4"></td>
              </tr>

              <tr class="border-b hover:bg-gray-50">
                <td class="py-3 px-4">3</td>
                <td class="py-3 px-4 font-medium">Conveyor Belt Check</td>
                <td class="py-3 px-4">Plant A</td>
                <td class="py-3 px-4">Routine</td>
                <td class="py-3 px-4">C. Lee</td>
                <td class="py-3 px-4">Supervisor</td>
                <td class="py-3 px-4">
                  <div class="flex items-center">
                    <button
                      data-id="1003"
                      class="stop-btn flex items-center justify-center h-10 bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg text-sm"
                    >
                      STOP
                    </button>
                    <button
                      data-id="1003"
                      class="manual-btn flex items-center justify-center w-10 h-10 bg-yellow-500 hover:bg-yellow-600 text-white font-bold rounded-lg text-sm ml-2"
                    >
                      <svg
                        class="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        ></path>
                      </svg>
                    </button>
                  </div>
                </td>
                <td class="py-3 px-4">
                  <button
                    data-id="1003"
                    class="print-btn bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg flex items-center text-sm"
                  >
                    <svg
                      class="w-4 h-4 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                      ></path>
                    </svg>
                    Print
                  </button>
                </td>
              </tr>

              <tr class="border-b hover:bg-gray-50">
                <td class="py-3 px-4">4</td>
                <td class="py-3 px-4 font-medium">Valve Recalibration</td>
                <td class="py-3 px-4">Plant C</td>
                <td class="py-3 px-4">Calibration</td>
                <td class="py-3 px-4">M. Brown</td>
                <td class="py-3 px-4">Manager</td>
                <td class="py-3 px-4">
                  <button
                    data-id="1004"
                    class="start-btn flex items-center justify-center h-10 bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg text-sm"
                  >
                    START
                  </button>
                </td>
                <td class="py-3 px-4"></td>
              </tr>

              <tr class="border-b hover:bg-gray-50">
                <td class="py-3 px-4">5</td>
                <td class="py-3 px-4 font-medium">Filter Cleaning</td>
                <td class="py-3 px-4">Plant B</td>
                <td class="py-3 px-4">Routine</td>
                <td class="py-3 px-4">S. White</td>
                <td class="py-3 px-4">Supervisor</td>
                <td class="py-3 px-4">
                  <span class="text-green-600 font-semibold">Completed</span>
                </td>
                <td class="py-3 px-4">
                  <button
                    data-id="1005"
                    class="print-btn bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg flex items-center text-sm"
                  >
                    <svg
                      class="w-4 h-4 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                      ></path>
                    </svg>
                    Print
                  </button>
                </td>
              </tr>

              <tr class="border-b hover:bg-gray-50">
                <td class="py-3 px-4">6</td>
                <td class="py-3 px-4 font-medium">Gearbox Oil Change</td>
                <td class="py-3 px-4">Plant A</td>
                <td class="py-3 px-4">Preventive</td>
                <td class="py-3 px-4">T. Harris</td>
                <td class="py-3 px-4">Manager</td>
                <td class="py-3 px-4">
                  <button
                    data-id="1006"
                    class="start-btn flex items-center justify-center h-10 bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg text-sm"
                  >
                    START
                  </button>
                </td>
                <td class="py-3 px-4"></td>
              </tr>

              <tr class="border-b hover:bg-gray-50">
                <td class="py-3 px-4">7</td>
                <td class="py-3 px-4 font-medium">Sensor Array Test</td>
                <td class="py-3 px-4">Plant C</td>
                <td class="py-3 px-4">Testing</td>
                <td class="py-3 px-4">R. Clark</td>
                <td class="py-3 px-4">Supervisor</td>
                <td class="py-3 px-4">
                  <button
                    data-id="1007"
                    class="start-btn flex items-center justify-center h-10 bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg text-sm"
                  >
                    START
                  </button>
                </td>
                <td class="py-3 px-4"></td>
              </tr>

              <tr class="border-b hover:bg-gray-50">
                <td class="py-3 px-4">8</td>
                <td class="py-3 px-4 font-medium">Emergency Stop Repair</td>
                <td class="py-3 px-4">Plant B</td>
                <td class="py-3 px-4">Corrective</td>
                <td class="py-3 px-4">L. Walker</td>
                <td class="py-3 px-4">Manager</td>
                <td class="py-3 px-4">
                  <div class="flex items-center">
                    <button
                      data-id="1008"
                      class="stop-btn flex items-center justify-center h-10 bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg text-sm"
                    >
                      STOP
                    </button>
                    <button
                      data-id="1008"
                      class="manual-btn flex items-center justify-center w-10 h-10 bg-yellow-500 hover:bg-yellow-600 text-white font-bold rounded-lg text-sm ml-2"
                    >
                      <svg
                        class="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        ></path>
                      </svg>
                    </button>
                  </div>
                </td>
                <td class="py-3 px-4">
                  <button
                    data-id="1008"
                    class="print-btn bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg flex items-center text-sm"
                  >
                    <svg
                      class="w-4 h-4 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                      ></path>
                    </svg>
                    Print
                  </button>
                </td>
              </tr>

              <tr class="border-b hover:bg-gray-50">
                <td class="py-3 px-4">9</td>
                <td class="py-3 px-4 font-medium">Safety Harness Insp.</td>
                <td class="py-3 px-4">Plant A</td>
                <td class="py-3 px-4">Routine</td>
                <td class="py-3 px-4">J. Doe</td>
                <td class="py-3 px-4">Supervisor</td>
                <td class="py-3 px-4">
                  <button
                    data-id="1009"
                    class="start-btn flex items-center justify-center h-10 bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg text-sm"
                  >
                    START
                  </button>
                </td>
                <td class="py-3 px-4"></td>
              </tr>

              <tr class="border-b hover:bg-gray-50">
                <td class="py-3 px-4">10</td>
                <td class="py-3 px-4 font-medium">Main Breaker Test</td>
                <td class="py-3 px-4">Plant C</td>
                <td class="py-3 px-4">Testing</td>
                <td class="py-3 px-4">M. Brown</td>
                <td class="py-3 px-4">Manager</td>
                <td class="py-3 px-4">
                  <button
                    data-id="1010"
                    class="start-btn flex items-center justify-center h-10 bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg text-sm"
                  >
                    START
                  </button>
                </td>
                <td class="py-3 px-4"></td>
              </tr>

              <tr class="border-b hover:bg-gray-50">
                <td class="py-3 px-4">11</td>
                <td class="py-3 px-4 font-medium">HVAC Unit 1 Service</td>
                <td class="py-3 px-4">Plant A</td>
                <td class="py-3 px-4">Preventive</td>
                <td class="py-3 px-4">A. Smith</td>
                <td class="py-3 px-4">Manager</td>
                <td class="py-3 px-4">
                  <span class="text-green-600 font-semibold">Completed</span>
                </td>
                <td class="py-3 px-4">
                  <button
                    data-id="1011"
                    class="print-btn bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg flex items-center text-sm"
                  >
                    <svg
                      class="w-4 h-4 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                      ></path>
                    </svg>
                    Print
                  </button>
                </td>
              </tr>

              <tr class="border-b hover:bg-gray-50">
                <td class="py-3 px-4">12</td>
                <td class="py-3 px-4 font-medium">Forklift Battery Swap</td>
                <td class="py-3 px-4">Plant B</td>
                <td class="py-3 px-4">Routine</td>
                <td class="py-3 px-4">S. White</td>
                <td class="py-3 px-4">Supervisor</td>
                <td class="py-3 px-4">
                  <button
                    data-id="1012"
                    class="start-btn flex items-center justify-center h-10 bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg text-sm"
                  >
                    START
                  </button>
                </td>
                <td class="py-3 px-4"></td>
              </tr>

              <tr class="border-b hover:bg-gray-50">
                <td class="py-3 px-4">13</td>
                <td class="py-3 px-4 font-medium">Access Panel Repair</td>
                <td class="py-3 px-4">Plant C</td>
                <td class="py-3 px-4">Corrective</td>
                <td class="py-3 px-4">R. Clark</td>
                <td class="py-3 px-4">Manager</td>
                <td class="py-3 px-4">
                  <button
                    data-id="1013"
                    class="start-btn flex items-center justify-center h-10 bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg text-sm"
                  >
                    START
                  </button>
                </td>
                <td class="py-3 px-4"></td>
              </tr>

              <tr class="border-b hover:bg-gray-50">
                <td class="py-3 px-4">14</td>
                <td class="py-3 px-4 font-medium">Fire Extinguisher Check</td>
                <td class="py-3 px-4">Plant A</td>
                <td class="py-3 px-4">Safety</td>
                <td class="py-3 px-4">T. Harris</td>
                <td class="py-3 px-4">Supervisor</td>
                <td class="py-3 px-4">
                  <div class="flex items-center">
                    <button
                      data-id="1014"
                      class="stop-btn flex items-center justify-center h-10 bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg text-sm"
                    >
                      STOP
                    </button>
                    <button
                      data-id="1014"
                      class="manual-btn flex items-center justify-center w-10 h-10 bg-yellow-500 hover:bg-yellow-600 text-white font-bold rounded-lg text-sm ml-2"
                    >
                      <svg
                        class="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        ></path>
                      </svg>
                    </button>
                  </div>
                </td>
                <td class="py-3 px-4">
                  <button
                    data-id="1014"
                    class="print-btn bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg flex items-center text-sm"
                  >
                    <svg
                      class="w-4 h-4 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                      ></path>
                    </svg>
                    Print
                  </button>
                </td>
              </tr>

              <tr class="border-b hover:bg-gray-50">
                <td class="py-3 px-4">15</td>
                <td class="py-3 px-4 font-medium">Compressor PM-200</td>
                <td class="py-3 px-4">Plant B</td>
                <td class="py-3 px-4">Preventive</td>
                <td class="py-3 px-4">L. Walker</td>
                <td class="py-3 px-4">Manager</td>
                <td class="py-3 px-4">
                  <button
                    data-id="1015"
                    class="start-btn flex items-center justify-center h-10 bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg text-sm"
                  >
                    START
                  </button>
                </td>
                <td class="py-3 px-4"></td>
              </tr>

              <tr class="border-b hover:bg-gray-50">
                <td class="py-3 px-4">16</td>
                <td class="py-3 px-4 font-medium">Weld Point Inspection</td>
                <td class="py-3 px-4">Plant C</td>
                <td class="py-3 px-4">Testing</td>
                <td class="py-3 px-4">M. Brown</td>
                <td class="py-3 px-4">Supervisor</td>
                <td class="py-3 px-4">
                  <button
                    data-id="1016"
                    class="start-btn flex items-center justify-center h-10 bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg text-sm"
                  >
                    START
                  </button>
                </td>
                <td class="py-3 px-4"></td>
              </tr>

              <tr class="border-b hover:bg-gray-50">
                <td class="py-3 px-4">17</td>
                <td class="py-3 px-4 font-medium">Cooling Tower Flush</td>
                <td class="py-3 px-4">Plant A</td>
                <td class="py-3 px-4">Routine</td>
                <td class="py-3 px-4">J. Doe</td>
                <td class="py-3 px-4">Manager</td>
                <td class="py-3 px-4">
                  <button
                    data-id="1017"
                    class="start-btn flex items-center justify-center h-10 bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg text-sm"
                  >
                    START
                  </button>
                </td>
                <td class="py-3 px-4"></td>
              </tr>

              <tr class="border-b hover:bg-gray-50">
                <td class="py-3 px-4">18</td>
                <td class="py-3 px-4 font-medium">Pressure Gauge Swap</td>
                <td class="py-3 px-4">Plant B</td>
                <td class="py-3 px-4">Calibration</td>
                <td class="py-3 px-4">A. Smith</td>
                <td class="py-3 px-4">Manager</td>
                <td class="py-3 px-4">
                  <button
                    data-id="1018"
                    class="start-btn flex items-center justify-center h-10 bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg text-sm"
                  >
                    START
                  </button>
                </td>
                <td class="py-3 px-4"></td>
              </tr>

              <tr class="border-b hover:bg-gray-50">
                <td class="py-3 px-4">19</td>
                <td class="py-3 px-4 font-medium">Loading Bay Door</td>
                <td class="py-3 px-4">Plant C</td>
                <td class="py-3 px-4">Corrective</td>
                <td class="py-3 px-4">R. Clark</td>
                <td class="py-3 px-4">Supervisor</td>
                <td class="py-3 px-4">
                  <div class="flex items-center">
                    <button
                      data-id="1019"
                      class="stop-btn flex items-center justify-center h-10 bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg text-sm"
                    >
                      STOP
                    </button>
                    <button
                      data-id="1019"
                      class="manual-btn flex items-center justify-center w-10 h-10 bg-yellow-500 hover:bg-yellow-600 text-white font-bold rounded-lg text-sm ml-2"
                    >
                      <svg
                        class="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        ></path>
                      </svg>
                    </button>
                  </div>
                </td>
                <td class="py-3 px-4">
                  <button
                    data-id="1019"
                    class="print-btn bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg flex items-center text-sm"
                  >
                    <svg
                      class="w-4 h-4 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                      ></path>
                    </svg>
                    Print
                  </button>
                </td>
              </tr>

              <tr class="border-b hover:bg-gray-50">
                <td class="py-3 px-4">20</td>
                <td class="py-3 px-4 font-medium">Control Room Cleaning</td>
                <td class="py-3 px-4">Plant A</td>
                <td class="py-3 px-4">Routine</td>
                <td class="py-3 px-4">C. Lee</td>
                <td class="py-3 px-4">Manager</td>
                <td class="py-3 px-4">
                  <button
                    data-id="1020"
                    class="start-btn flex items-center justify-center h-10 bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg text-sm"
                  >
                    START
                  </button>
                </td>
                <td class="py-3 px-4"></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup></script>

<style>
.vertical-text {
  writing-mode: vertical-rl;
  transform: rotate(180deg);
}
</style>
