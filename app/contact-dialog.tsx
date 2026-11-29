"use client";

import {
  createContext,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Copy, Phone, X } from "lucide-react";
import { contact, unavailableContactMessage } from "./contact";

const dialogId = "library-contact-dialog";
const OpenContact = createContext<() => void>(() => {});
const dialNumber = contact.phoneNumber
  ? `${contact.countryCode}${contact.phoneNumber}`
  : null;

export function ContactButton({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const openContact = useContext(OpenContact);

  return (
    <button
      type="button"
      className={`cursor-pointer ${className ?? ""}`}
      aria-haspopup="dialog"
      aria-controls={dialogId}
      onClick={(event) => {
        event.currentTarget.focus({ preventScroll: true });
        openContact();
      }}
    >
      {children}
    </button>
  );
}

export function ContactDialogProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const backdropPressed = useRef(false);
  const dialogSession = useRef(0);
  const [feedback, setFeedback] = useState("");

  function openContact() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    dialogSession.current += 1;
    backdropPressed.current = false;
    setFeedback("");
    dialog.showModal();
  }

  async function copyNumber() {
    if (!dialNumber) return;
    const session = dialogSession.current;
    let message: string;

    try {
      await navigator.clipboard.writeText(dialNumber);
      message = "Number copied.";
    } catch {
      message = "Could not copy. You can select and copy the number above.";
    }

    if (dialogRef.current?.open && session === dialogSession.current) {
      setFeedback(message);
    }
  }

  return (
    <OpenContact.Provider value={openContact}>
      {children}

      <dialog
        id={dialogId}
        ref={dialogRef}
        className="contact-dialog"
        aria-labelledby="library-contact-title"
        aria-describedby="library-contact-number"
        onPointerDown={(event) => {
          backdropPressed.current = event.target === event.currentTarget;
        }}
        onClick={(event) => {
          if (backdropPressed.current && event.target === event.currentTarget) {
            event.currentTarget.close();
          }
          backdropPressed.current = false;
        }}
      >
        <div className="contact-dialog-panel theme-card-dark relative rounded-3xl p-5 sm:p-7">
          <button
            type="button"
            className="theme-button theme-button-outline absolute top-4 right-4 grid size-11 cursor-pointer place-items-center"
            aria-label="Close contact dialog"
            onClick={() => dialogRef.current?.close()}
          >
            <X aria-hidden="true" className="size-5" />
          </button>

          <div className="theme-icon-dark mb-4 size-11">
            <Phone aria-hidden="true" className="size-5" />
          </div>
          <h2 id="library-contact-title" className="text-2xl font-bold text-white">
            {contact.name}
          </h2>
          <p id="library-contact-number" className="mt-2 text-lg font-semibold text-violet-200 tabular-nums">
            {dialNumber
              ? `${contact.countryCode} ${contact.phoneNumber}`
              : unavailableContactMessage}
          </p>

          <div className="mt-6 grid gap-3 min-[400px]:grid-cols-2">
            {dialNumber ? (
              <a
                href={`tel:${dialNumber}`}
                className="theme-button theme-button-lavender inline-flex items-center justify-center gap-2 px-4 py-3"
              >
                <Phone aria-hidden="true" className="size-4" />
                Call Now
              </a>
            ) : (
              <button type="button" disabled className="theme-button theme-button-lavender cursor-not-allowed px-4 py-3 opacity-60 hover:bg-[#e5cbff]">
                Call Now
              </button>
            )}
            {dialNumber && (
              <button
                type="button"
                onClick={copyNumber}
                className="theme-button theme-button-outline inline-flex cursor-pointer items-center justify-center gap-2 px-4 py-3"
              >
                <Copy aria-hidden="true" className="size-4" />
                Copy Number
              </button>
            )}
          </div>
          <p role="status" className="mt-3 min-h-5 text-sm text-violet-200">
            {feedback}
          </p>
        </div>
      </dialog>
    </OpenContact.Provider>
  );
}
