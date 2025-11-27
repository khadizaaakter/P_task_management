import { createRouter, createWebHistory } from "vue-router";
import Cookies from "js-cookie";

import Login from "@/views/login/index.vue";
import Dashboard from "@/views/dashboard/index.vue";
import User from "@/views/user/index.vue";
import Role from "@/views/user/Role.vue";
import Permission from "@/views/user/Permission.vue";
import MaintenanceData from "@/views/MaintenanceData.vue";
import Report from "@/views/Report/report.vue";
import MachineHistory from "@/views/Report/machine-history.vue";
import OverallReport from "@/views/Report/overall-report.vue";
import BreakDownReport from "@/views/Report/breakdown-report.vue";
import MachineList from "@/views/MachineList/machine-list.vue";
import MachineNameList from "@/views/setupmenu/machine-name-list.vue";
import PlantList from "@/views/PlantList/plant-list.vue";
import ManagementDashboard from "@/views/ManpowerManagement/management-dashboard.vue";
import MachineTransaction from "@/views/transaction/machine-transaction.vue";

const routes = [
  {
    path: "/",
    name: "login",
    component: Login,
  },
  {
    path: "/home",
    name: "home",
    component: Dashboard,
  },
  {
    path: "/report",
    name: "report",
    component: Report,
  },

  {
    path: "/user",
    name: "user",
    component: User,
  },
  {
    path: "/role",
    name: "role",
    component: Role,
  },
  {
    path: "/permission",
    name: "permission",
    component: Permission,
  },
  {
    path: "/maintenance-data",
    name: "maintenanceData",
    component: MaintenanceData,
  },
  {
    path: "/machine-list",
    name: "machine-list",
    component: MachineList,
  },
  {
    path: "/machine-transaction",
    name: "machine-transaction",
    component: MachineTransaction
  },
  {
    path: "/machine-name-list",
    name: "machine-name-list",
    component: MachineNameList,
  },
  { path: "/plant-list", name: "plant-list", component: PlantList },
  {
    path: "/machine-history",
    name: "machine-history",
    component: MachineHistory,
  },
  {
    path: "/overall-report",
    name: "overall-report",
    component: OverallReport,
  },
  {
    path: "/breakdown-report",
    name: "breakdown-report",
    component: BreakDownReport,
  },
  {
    path: "/breakdown-report",
    name: "breakdown-report",
    component: BreakDownReport,
  },
  {
    path: "/management-dashboard",
    name: "management-dashboard",
    component: ManagementDashboard,
  },
  {
    path: "/:catchAll(.*)",
    redirect: "/",
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

router.beforeEach((to, from, next) => {
  const token = Cookies.get("token");
  if (to.path === "/" && !token) {
    next();
  } else if (to.path === "/" && token) {
    next("/home");
  } else if (token) {
    next();
  } else {
    next("/");
  }
});
export default router;
