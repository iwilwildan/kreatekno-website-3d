import { X } from "@phosphor-icons/react/ssr";
import "./desk-search.css";

export function DeskSearchClose({ label, onClose }: { label: string; onClose: () => void }) {
  return (
    <button type="button" className="desk-search-close" onClick={onClose} aria-label={label}>
      <X size={20} aria-hidden />
    </button>
  );
}
