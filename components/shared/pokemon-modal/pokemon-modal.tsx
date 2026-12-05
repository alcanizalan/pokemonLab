"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import styles from "./pokemon-modal.module.css";

export default function PokemonModal({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        dialog?.showModal();
        return () => dialog?.close();
    }, []);

    return (
        <dialog
            ref={dialogRef}
            className={styles.modal}
            aria-label="Pokémon details"
            onCancel={(event) => {
                event.preventDefault();
                router.back();
            }}
            onClick={(event) => {
                if (event.target === event.currentTarget) router.back();
            }}
        >
            <div className={styles.content}>
                <button className={styles.closeButton} type="button" onClick={() => router.back()} aria-label="Close">
                    ✕
                </button>
                {children}
            </div>
        </dialog>
    );
}
