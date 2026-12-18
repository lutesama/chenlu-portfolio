"use client";

import { useEffect, useRef, useState, type ComponentPropsWithoutRef, type ReactNode } from "react";
import s from "./image-lightbox.module.css";
import imageSizes from "./image-dimensions.json";

type Locale = "en" | "zh";
type Image = { src: string; alt: string; caption?: string };

export function InspectableImage({ locale = "en", label, caption, className, alt, ...image }: ComponentPropsWithoutRef<"img"> & { locale?: Locale; label: string; caption?: string }) {
  const dimensions=(imageSizes as Record<string,number[]>)[String(image.src)];
  return <button className={`${s.trigger} ${className ?? ""}`} type="button" aria-label={`${locale === "zh" ? "放大" : "Enlarge"} ${label}`} data-lightbox-trigger="true" data-lightbox-src={image.src} data-lightbox-alt={alt} data-lightbox-caption={caption}>
    <img {...image} width={image.width ?? dimensions?.[0]} height={image.height ?? dimensions?.[1]} alt={alt ?? ""} loading="lazy" decoding="async" />
    <span className={s.affordance} aria-hidden="true">＋</span>
  </button>;
}

export function ImageLightbox({ children, locale = "en", name, ...props }: ComponentPropsWithoutRef<"div"> & { locale?: Locale; name?: string; children: ReactNode }) {
  const [viewer, setViewer] = useState<{ images: Image[]; index: number } | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const isOpen = viewer !== null;

  useEffect(() => {
    if (!isOpen) return;
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    const body = document.body;
    const overflow = body.style.overflow;
    const paddingRight = body.style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = "hidden";
    if (scrollbar) body.style.paddingRight = `${parseFloat(getComputedStyle(body).paddingRight) + scrollbar}px`;
    dialog.showModal();
    closeRef.current?.focus();
    return () => {
      if (dialog.open) dialog.close();
      body.style.overflow = overflow;
      body.style.paddingRight = paddingRight;
    };
  }, [isOpen]);

  function open(event: React.MouseEvent<HTMLDivElement>) {
    const trigger = (event.target as Element).closest<HTMLButtonElement>("[data-lightbox-trigger]");
    if (!trigger || !event.currentTarget.contains(trigger)) return;
    const triggers = [...event.currentTarget.querySelectorAll<HTMLButtonElement>("[data-lightbox-trigger]")];
    triggerRef.current = trigger;
    setViewer({ images: triggers.map((item) => ({ src: item.dataset.lightboxSrc!, alt: item.dataset.lightboxAlt!, caption: item.dataset.lightboxCaption })), index: triggers.indexOf(trigger) });
  }

  function closed() {
    setViewer(null);
    triggerRef.current?.focus({ preventScroll: true });
  }

  function move(offset: number) {
    setViewer((current) => current && { ...current, index: Math.max(0, Math.min(current.images.length - 1, current.index + offset)) });
  }

  const image = viewer?.images[viewer.index];
  const labels = locale === "zh" ? { viewer: "图片查看器", close: "关闭放大图片", previous: "上一张图片", next: "下一张图片" } : { viewer: "Image viewer", close: "Close enlarged image", previous: "Previous image", next: "Next image" };

  return <>
    {/* Event delegation keeps one viewer instance per gallery. */}
    {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
    <div {...props} onClick={open}>{children}</div>
    {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
    <dialog ref={dialogRef} className={s.dialog} aria-label={labels.viewer} onClose={closed} onClick={(event) => {
      if (event.target === event.currentTarget) event.currentTarget.close();
    }} onKeyDown={(event) => {
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
      if (event.key === "Tab") {
        const controls = [...event.currentTarget.querySelectorAll<HTMLButtonElement>("button:not(:disabled)")];
        const next = event.shiftKey ? controls.at(-1) : controls[0];
        if ((event.shiftKey && document.activeElement === controls[0]) || (!event.shiftKey && document.activeElement === controls.at(-1))) {
          event.preventDefault();
          next?.focus();
        }
      }
    }}>
      <button ref={closeRef} className={s.close} type="button" aria-label={labels.close} onClick={() => dialogRef.current?.close()}>×</button>
      {image && <div className={s.content}>
        <img className={s.image} src={image.src} alt={image.alt} loading="lazy" decoding="async" />
        {(name || image.caption || viewer.images.length > 1) && <div className={s.meta}><span>{image.caption || name}</span>{viewer.images.length > 1 && <span data-lightbox-count>{viewer.index + 1} / {viewer.images.length}</span>}</div>}
      </div>}
      {viewer && viewer.images.length > 1 && <div className={s.controls}>
        <button type="button" aria-label={labels.previous} disabled={viewer.index === 0} onClick={() => move(-1)}>←</button>
        <button type="button" aria-label={labels.next} disabled={viewer.index === viewer.images.length - 1} onClick={() => move(1)}>→</button>
      </div>}
    </dialog>
  </>;
}
