import Cookies from "js-cookie";

/* STAGGING */
// export const imgBase = "https://webapps.acibd.com/api/pharmacy-app-stagging/storage";
export const apiBase = "https://webapps.acibd.com/api/tm/api";

export const getToken = () => {
    return {
        headers: {
            Authorization: `Bearer ${Cookies.get("token")}`,
        },
    };
};
