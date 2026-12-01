import { WA_NUMBER } from "./site";

/** wa.me click-to-chat link with a prefilled message. */
export function waHref(message: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}
