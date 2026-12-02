import { z } from "zod";

const WISH_MESSAGE_MAX = 500;
const WISH_NAME_MAX = 100;

export const wishSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập tên")
    .max(WISH_NAME_MAX, `Tên tối đa ${WISH_NAME_MAX} ký tự`),
  message: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập Lời Chúc Phúc")
    .max(WISH_MESSAGE_MAX, `Lời chúc tối đa ${WISH_MESSAGE_MAX} ký tự`),
});
