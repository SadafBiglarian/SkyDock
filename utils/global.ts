import moment from "moment-jalaali";

export const DEFAULT_ERROR_MESSAGE = "مشکلی پیش آمده است!";

export const getUsernameFromEmail = (email: string): string => {
  const atIndex = email.indexOf("@");
  if (atIndex > 0) {
    return email.substring(0, atIndex);
  }
  return email;
};

export function dateGregorianToJalali(value: string): string {
  moment.loadPersian({ dialect: "persian-modern" });
  if (value) {
    const m = moment(value, "YYYY/MM/DD").locale("fa");
    return m.format("jD jMMMM jYYYY");
  }
  return "";
}

export const extractNameFromPath = (path: string): string => {
  const cleanedPath = path.endsWith("/") ? path.slice(0, -1) : path;
  const parts = cleanedPath.split("/");
  return parts[parts.length - 1];
};
