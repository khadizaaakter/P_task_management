export const highlightedText = (text, search) => {
    if (!search) return text;
    const regex = new RegExp(`(${search})`, "gi");
    return text?.replace(
        regex,
        '<span class="bg-yellow-200 font-semibold">$1</span>'
    );
};

export function formatNumber(number) {
    return new Intl.NumberFormat("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(number);
}
export function hasPermission(route) {
    const user_permissions = JSON.parse(localStorage.getItem("user_permissions"));
    // console.log(user_permissions);
    return user_permissions?.some((item) => item == route?.name);
}