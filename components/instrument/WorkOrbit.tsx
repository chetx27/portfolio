'use client';

import Image from 'next/image';
import { forwardRef } from 'react';

export const WorkOrbit = forwardRef<HTMLDivElement>(function WorkOrbit(_, ref) {
    return (
        <div ref={ref} className="orbit-figure" aria-hidden="true">
            <div className="orbit-stage">
                <div className="orbit-rig">
                    <Image
                        src="/chethana-cutout.png"
                        alt=""
                        fill
                        priority
                        sizes="(max-width: 800px) 72vh, 40vw"
                        className="orbit-cut orbit-photo"
                    />
                    <Image
                        src="/chethana-silhouette.png"
                        alt=""
                        fill
                        sizes="(max-width: 800px) 72vh, 40vw"
                        className="orbit-cut orbit-white"
                    />
                </div>
            </div>
        </div>
    );
});
