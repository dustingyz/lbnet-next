import { format } from "date-fns";
import { toZonedTime } from "date-fns-tz";

const defaultTz = "Asia/Tokyo";
const defaultFormater = "yyyy年MM月dd日";

export const utcToTz = (dt: Date, tz?: string) => {
  return toZonedTime(dt, defaultTz);
};

interface DateFmtOptions {
  tz?: string;
  fmt?: string;
}

export const dtToString = (dt: Date, {tz, fmt}: DateFmtOptions = {}) => {
  const datetm = utcToTz(dt, tz);
  const fmtString = fmt || defaultFormater;
  return format(datetm, fmtString);
};
