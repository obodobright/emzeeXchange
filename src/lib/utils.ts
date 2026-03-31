export function formatNumber(value: string) {
    if (!value) return "";
    const num = value.toString().replace(/[^0-9.]/g, ""); // remove non-numeric
    return Number(num).toLocaleString("en-NG"); // format with commas
  }

  export function formatNumberNoComma(value: string) {
    if (!value) return "";
    const num = value.toString().replace(/[^0-9.]/g, ""); // keep only numbers
    return num; // return as-is (no commas)
  }