'use client'

import { useState } from 'react'
import Image from 'next/image'

type Shot = { src: string; alt: string }

export function ProjectGallery({ name, images }: { name: string; images: Shot[] }) {
    const [active, setActive] = useState(0)
    const current = images[active]

    return (
        <figure className="sm:col-span-2">
            <div className="overflow-hidden rounded-lg border border-border bg-surface shadow-[0_24px_48px_-32px_rgb(15_27_45/0.4)]">
                <div className="flex items-center gap-1.5 border-b border-border px-3 py-2" aria-hidden>
                    <span className="h-2.5 w-2.5 rounded-full bg-border" />
                    <span className="h-2.5 w-2.5 rounded-full bg-border" />
                    <span className="h-2.5 w-2.5 rounded-full bg-border" />
                </div>
                <Image
                    key={current.src}
                    src={current.src}
                    alt={`${name}: ${current.alt}`}
                    width={1440}
                    height={900}
                    sizes="(min-width: 1152px) 700px, (min-width: 768px) 60vw, 100vw"
                    className="aspect-[16/10] h-auto w-full object-cover object-top"
                />
            </div>

            {images.length > 1 && (
                <div className="mt-3 grid grid-cols-4 gap-2" role="group" aria-label={`${name} screenshots`}>
                    {images.map((shot, index) => (
                        <button
                            key={shot.src}
                            type="button"
                            onClick={() => setActive(index)}
                            aria-pressed={index === active}
                            aria-label={`Show screenshot: ${shot.alt}`}
                            className={`overflow-hidden rounded-md border-2 transition-colors ${
                                index === active ? 'border-ledger' : 'border-transparent opacity-70 hover:opacity-100'
                            }`}
                        >
                            <Image
                                src={shot.src}
                                alt=""
                                width={1440}
                                height={900}
                                sizes="160px"
                                className="aspect-[16/10] h-auto w-full object-cover object-top"
                            />
                        </button>
                    ))}
                </div>
            )}

            <figcaption className="mt-2 text-sm text-muted-foreground">{current.alt}</figcaption>
        </figure>
    )
}
