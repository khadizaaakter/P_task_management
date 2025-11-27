<template>
  <a-layout-sider
    v-model:collapsed="collapsed"
    collapsible
    class="overflow-y-auto whitespace-nowrap"
  >
    <p class="text-white font-bold text-4xl p-4 text-center">TMS</p>
    <a-menu
      v-model:openKeys="state.openKeys"
      v-model:selectedKeys="state.selectedKeys"
      mode="inline"
      theme="dark"
      :inline-collapsed="collapsed"
      :items="items"
    ></a-menu>
  </a-layout-sider>
</template>

<script setup>
import { ref, reactive, watch, h } from "vue";
import {
  InboxOutlined,
  UserOutlined,
  SettingOutlined,
  FileDoneOutlined,
  SwapOutlined,
  FormOutlined,
} from "@ant-design/icons-vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

const collapsed = ref(false);
const state = reactive({
  openKeys: [],
  selectedKeys: [route.path],
});

const items = [
  {
    key: "/home",
    label: "Dashboard",
    icon: () => h(InboxOutlined),
    onClick: () => router.push("/home"),
    name: "home",
  },

  {
    key: "/maintenance-data",
    label: "Maintenance Data",
    icon: () => h(InboxOutlined),
    onClick: () => router.push("/maintenance-data"),
    name: "maintenanceData",
  },

  {
    key: "transaction",
    label: "Transaction",
    icon: () => h(SwapOutlined),
    children: [
      {
        key: "machine-transaction",
        label: "Machine Transaction",
        onClick: () => router.push("/machine-transaction"),
        name: "machine-transaction",
      },
    ],
  },

  {
    key: "report",
    label: "Report",
    icon: () => h(FileDoneOutlined),
    // onClick: () => router.push("/report"),
    // name: "report",
    children: [
      {
        key: "machinehistory",
        label: "Machine History",
        onClick: () => router.push("/machine-history"),
        name: "machine-history",
      },
      {
        key: "overallreport",
        label: "Overall Report",
        onClick: () => router.push("/overall-report"),
        name: "overall-report",
      },
      {
        key: "breakdownreport",
        label: "Breakdown Report",
        onClick: () => router.push("/breakdown-report"),
        name: "breakdown-report",
      },
    ],
  },

  {
    key: "settings",
    label: "Settings",
    icon: () => h(SettingOutlined),
    children: [
      {
        key: "user",
        label: "User Management",
        icon: () => h(UserOutlined),
        children: [
          {
            key: "/user",
            label: "User",
            onClick: () => router.push("/user"),
            name: "user",
          },
          {
            key: "/role",
            label: "Role",
            onClick: () => router.push("/role"),
            name: "role",
          },
          {
            key: "/permission",
            label: "Permission",
            onClick: () => router.push("/permission"),
            name: "permission",
          },
        ],
      },
      {
        key: "/machine",
        label: "Machine List",
        onClick: () => router.push("/machine-list"),
        name: "machine-list",
      },
      {
        key: "/plantlist",
        label: "Plant List",
        onClick: () => router.push("/plant-list"),
        name: "plant-list",
      },
    ],
  },

  // {
  //   key: "setup",
  //   label: "Setup",
  //   icon: () => h(FormOutlined),
  //   children: [
  //     {
  //       key: "/machinename",
  //       label: "Machine Name List",
  //       onClick: () => router.push("/machine-name-list"),
  //       name: "machine-name-list",
  //     },
  //   ],
  // },
];

watch(
  () => route.name,
  (newName) => {
    const parentKey = items.find((item) =>
      item.children?.some((child) => child.name === newName)
    )?.key;

    state.openKeys = parentKey ? [parentKey] : [];

    state.selectedKeys = [
      items
        .flatMap((item) => (item.children ? item.children : [item]))
        .find((child) => child.name === newName)?.key || route.path,
    ];
  },
  { immediate: true }
);
</script>
