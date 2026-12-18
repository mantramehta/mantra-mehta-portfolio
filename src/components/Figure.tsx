import { useRef } from "react";
import type { Shot } from "../data/projects";
import { Icon } from "./ui";

/** Screenshot or figure that opens full size in an accessible native <dialog>. */
export function Figure({
  shot,
  label,
  className = "",
  priority = false,
  light = false,
  mat = true,
}: {
  shot: Shot;
  /** Optional figure number, e.g. "Fig. 2". */
  label?: string;
  className?: string;
  priority?: boolean;
  /** White mat for figures with white backgrounds (matplotlib plots). */
  light?: boolean;
  /** Stone mat around screenshots. */
  mat?: boolean;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <figure className={className}>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className={`group relative block w-full cursor-zoom-in ${light ? "border border-rule bg-white p-3" : mat ? "bg-paper-2 p-2.5 sm:p-4" : ""}`}
        aria-label={`View larger: ${shot.alt}`}
      >
        <img
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding="async"
          className={`h-auto w-full ${light ? "" : "border border-rule"}`}
        />
        <span className="absolute top-4 right-4 grid size-8 place-items-center bg-ink text-paper opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          <Icon.Expand width={14} height={14} />
        </span>
      </button>
      <figcaption className="mt-3 text-[13.5px] leading-snug text-ink-3">
        {label && <span className="mr-1.5 text-ink-2">{label}</span>}
        {shot.caption}
      </figcaption>

      <dialog
        ref={dialogRef}
        aria-label={shot.caption}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
        className="m-auto max-h-[94vh] max-w-[94vw] overflow-visible bg-transparent p-0"
      >
        <div className="relative">
          <img src={shot.src} alt={shot.alt} className={`max-h-[86vh] w-auto max-w-[94vw] ${light ? "bg-white" : ""}`} />
          <p className="mt-3 text-center text-[14px] text-night-fg">{shot.caption}</p>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="absolute -top-3 -right-3 grid size-9 place-items-center bg-paper text-ink hover:bg-paper-2"
            aria-label="Close"
            autoFocus
          >
            <Icon.Close width={16} height={16} />
          </button>
        </div>
      </dialog>
    </figure>
  );
}
