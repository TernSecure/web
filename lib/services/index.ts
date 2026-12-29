import type { ProductSlug } from "@/lib/products";
import { auth } from "./auth";
import { chat } from "./chat";
import { realtime } from "./realtime";
import type { ServiceContent } from "./types";
import { voice } from "./voice";

/**
 * To fill the page of a service, add its content here. The layout is in
 * `components/service/`.
 */
export const serviceContent: Partial<Record<ProductSlug, ServiceContent>> = {
  auth,
  realtime,
  chat,
  voice,
};
