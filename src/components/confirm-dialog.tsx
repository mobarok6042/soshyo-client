"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Props = { title: string; onClose: () => void; children: ReactNode; wide?: boolean };

/** Render it to open it. Escape and the backdrop close it. */
export function Modal({ title, onClose, children, wide }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className="modal modal-bottom sm:modal-middle"
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className={`modal-box ${wide ? "sm:max-w-3xl" : ""}`}>
        <h3 className="mb-4 text-2xl font-semibold">{title}</h3>
        {children}
      </div>
      <button type="button" className="modal-backdrop" onClick={onClose} aria-label="Close" />
    </dialog>
  );
}

type ConfirmProps = {
  title: string;
  message: string;
  action: string;
  isPending: boolean;
  onConfirm: () => void;
  onClose: () => void;
};

export function ConfirmDialog({ title, message, action, isPending, onConfirm, onClose }: ConfirmProps) {
  return (
    <Modal title={title} onClose={onClose}>
      <p>{message}</p>
      <div className="modal-action">
        <button type="button" className="btn btn-ghost" onClick={onClose}>
          Go back
        </button>
        <button type="button" className="btn btn-error" disabled={isPending} onClick={onConfirm}>
          {isPending && <span className="loading loading-spinner loading-sm" />}
          {action}
        </button>
      </div>
    </Modal>
  );
}
