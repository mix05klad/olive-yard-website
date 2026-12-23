
"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type GalleryPhoto = {
  src: string;
  alt: string;
};

type Props = {
  photos: GalleryPhoto[];
  openLabel: string;
  closeLabel: string;
  dialogLabel: string;
};

export default function GalleryGrid({
  photos,
  openLabel,
  closeLabel,
  dialogLabel,
}: Props) {
  const [selected, setSelected] =
    useState<GalleryPhoto | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  function openPhoto(
    photo: GalleryPhoto,
    trigger: HTMLButtonElement,
  ) {
    triggerRef.current = trigger;
    setSelected(photo);
    dialogRef.current?.showModal();
  }

  function handleClose() {
    setSelected(null);
    triggerRef.current?.focus();
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:auto-rows-[210px] lg:auto-rows-[250px] md:gap-4">
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            aria-label={`${openLabel}: ${photo.alt}`}
            onClick={(event) =>
              openPhoto(photo, event.currentTarget)
            }
            className={`
              group relative block min-h-0 min-w-0
              overflow-hidden rounded-xl
              bg-olive-100 cursor-zoom-in
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-olive-600
              ${
                index === 0
                  ? "col-span-2 aspect-[4/3] md:row-span-2 md:aspect-auto"
                  : "aspect-square md:aspect-auto"
              }
            `}
          >
            <Image
              src={photo.src}
              alt=""
              fill
              sizes={
                index === 0
                  ? "(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 640px"
                  : "(max-width: 767px) 50vw, (max-width: 1279px) 25vw, 320px"
              }
              className="
                object-cover
                motion-safe:transition-transform
                motion-safe:duration-500
                motion-safe:group-hover:scale-105
              "
            />
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        onClose={handleClose}
        aria-label={dialogLabel}
        className="
          fixed inset-0 m-auto
          w-11/12 max-w-5xl max-h-[90dvh]
          overflow-y-auto rounded-xl
          bg-ivory p-4 text-earth-900
          backdrop:bg-earth-900/80
          md:p-6
        "
      >
        <div className="flex justify-end mb-4">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="
              px-4 py-2 rounded-md
              bg-olive-600 text-ivory
              hover:bg-olive-700
              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-olive-600
              cursor-pointer
            "
          >
            {closeLabel}
          </button>
        </div>

        {selected && (
          <>
            <div className="relative h-[65dvh] max-h-[640px] w-full">
              <Image
                src={selected.src}
                alt={selected.alt}
                fill
                sizes="(min-width: 1024px) 960px, 90vw"
                className="object-contain"
              />
            </div>

            <p className="mt-4 text-center font-sans text-sm">
              {selected.alt}
            </p>
          </>
        )}
      </dialog>
    </>
  );
}
