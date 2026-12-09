'use client';

import { useEffect, useRef, useState } from 'react';

type SelBox = {
    x: number;
    y: number;
    w: number;
    h: number;
    on: boolean;
};

function formatCoord(value: number): string {
    return String(Math.max(0, Math.round(value))).padStart(4, '0');
}

export function CursorTracer() {
    const crossRef = useRef<HTMLDivElement>(null);
    const coordsRef = useRef<HTMLDivElement>(null);
    const pillRef = useRef<HTMLDivElement>(null);
    const [enabled, setEnabled] = useState(false);
    const [active, setActive] = useState(false);
    const [interactive, setInteractive] = useState(false);
    const [openMode, setOpenMode] = useState(false);
    const [openLabel, setOpenLabel] = useState('OPEN');
    const [selBox, setSelBox] = useState<SelBox>({ x: 0, y: 0, w: 0, h: 0, on: false });

    useEffect(() => {
        const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
        const sync = () => {
            const ok = fine.matches && !reduced.matches;
            setEnabled(ok);
            document.documentElement.classList.toggle('has-tracer', ok);
        };
        sync();
        fine.addEventListener('change', sync);
        reduced.addEventListener('change', sync);
        return () => {
            document.documentElement.classList.remove('has-tracer');
            fine.removeEventListener('change', sync);
            reduced.removeEventListener('change', sync);
        };
    }, []);

    useEffect(() => {
        if (!enabled) return;

        const targetPos = { x: -100, y: -100 };
        const crossPos = { x: -100, y: -100 };
        const coordsPos = { x: -100, y: -100 };
        const pillPos = { x: -100, y: -100 };
        let visible = false;
        let isOpen = false;
        let hoveredSel: HTMLElement | null = null;
        let raf = 0;

        const updateSelRect = () => {
            if (!hoveredSel || !hoveredSel.isConnected) {
                setSelBox((prev) => (prev.on ? { ...prev, on: false } : prev));
                return;
            }
            const rect = hoveredSel.getBoundingClientRect();
            const padX = Number(hoveredSel.dataset.selPadx ?? 8);
            const padY = Number(hoveredSel.dataset.selPady ?? 6);
            setSelBox({
                x: Math.round(rect.left - padX),
                y: Math.round(rect.top - padY),
                w: Math.round(rect.width + padX * 2),
                h: Math.round(rect.height + padY * 2),
                on: true,
            });
        };

        const loop = () => {
            crossPos.x += (targetPos.x - crossPos.x) * 0.38;
            crossPos.y += (targetPos.y - crossPos.y) * 0.38;
            coordsPos.x += (targetPos.x - coordsPos.x) * 0.26;
            coordsPos.y += (targetPos.y - coordsPos.y) * 0.26;
            pillPos.x += (targetPos.x - pillPos.x) * 0.18;
            pillPos.y += (targetPos.y - pillPos.y) * 0.18;

            if (crossRef.current) {
                crossRef.current.style.transform = `translate3d(${crossPos.x.toFixed(2)}px, ${crossPos.y.toFixed(2)}px, 0)`;
            }
            if (coordsRef.current) {
                coordsRef.current.style.transform = `translate3d(${(coordsPos.x + 12).toFixed(2)}px, ${(coordsPos.y + 10).toFixed(2)}px, 0)`;
                coordsRef.current.textContent = `X ${formatCoord(targetPos.x)} Y ${formatCoord(targetPos.y)}`;
            }
            if (pillRef.current) {
                pillRef.current.style.transform = `translate3d(${(pillPos.x + 14).toFixed(2)}px, ${(pillPos.y + 14).toFixed(2)}px, 0) scale(${isOpen ? 1 : 0.86})`;
            }
            raf = window.requestAnimationFrame(loop);
        };

        const inspectTarget = (el: HTMLElement | null) => {
            const openEl = el?.closest<HTMLElement>('[data-cursor="open"]');
            isOpen = Boolean(openEl);
            setOpenMode(isOpen);
            if (openEl) {
                setOpenLabel(openEl.dataset.cursorLabel || 'OPEN');
            }

            const hit = el?.closest('a, button, summary, [role="button"], [data-cursor], [data-selbox]');
            setInteractive(Boolean(hit));

            const selTarget = el?.closest<HTMLElement>('[data-selbox]');
            if (selTarget !== hoveredSel) {
                hoveredSel = selTarget ?? null;
                updateSelRect();
            }
        };

        const onPointerMove = (event: PointerEvent) => {
            if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
            targetPos.x = event.clientX;
            targetPos.y = event.clientY;
            if (!visible) {
                visible = true;
                crossPos.x = event.clientX;
                crossPos.y = event.clientY;
                coordsPos.x = event.clientX;
                coordsPos.y = event.clientY;
                pillPos.x = event.clientX;
                pillPos.y = event.clientY;
                setActive(true);
            }
            inspectTarget(event.target as HTMLElement | null);
        };

        const onLeave = () => {
            visible = false;
            isOpen = false;
            hoveredSel = null;
            setActive(false);
            setOpenMode(false);
            setInteractive(false);
            setSelBox((prev) => ({ ...prev, on: false }));
        };

        const onScrollOrResize = () => {
            if (hoveredSel) updateSelRect();
        };

        window.addEventListener('pointermove', onPointerMove, { passive: true });
        document.addEventListener('pointerleave', onLeave);
        window.addEventListener('blur', onLeave);
        window.addEventListener('scroll', onScrollOrResize, { passive: true });
        window.addEventListener('resize', onScrollOrResize, { passive: true });
        raf = window.requestAnimationFrame(loop);

        return () => {
            window.cancelAnimationFrame(raf);
            window.removeEventListener('pointermove', onPointerMove);
            document.removeEventListener('pointerleave', onLeave);
            window.removeEventListener('blur', onLeave);
            window.removeEventListener('scroll', onScrollOrResize);
            window.removeEventListener('resize', onScrollOrResize);
        };
    }, [enabled]);

    if (!enabled) return null;

    return (
        <>
            <div
                ref={crossRef}
                className={`tracer-cross${active ? ' is-on' : ''}${interactive ? ' is-hit' : ''}`}
                aria-hidden="true"
            >
                <span className="tracer-h" />
                <span className="tracer-v" />
            </div>
            <div
                ref={coordsRef}
                className={`tracer-coords${active && !openMode ? ' is-on' : ''}`}
                aria-hidden="true"
            >
                X 0000 Y 0000
            </div>
            <div
                ref={pillRef}
                className={`tracer-open${active && openMode ? ' is-on' : ''}`}
                aria-hidden="true"
            >
                <span className="tracer-sq" />
                <span>{openLabel} →</span>
            </div>
            <div
                className={`selbox selbox-float${selBox.on ? ' is-on' : ''}`}
                style={{
                    transform: `translate3d(${selBox.x}px, ${selBox.y}px, 0)`,
                    width: `${selBox.w}px`,
                    height: `${selBox.h}px`,
                }}
                aria-hidden="true"
            >
                <i />
                <i />
                <i />
                <i />
                <span>
                    {selBox.w} × {selBox.h}
                </span>
            </div>
        </>
    );
}
