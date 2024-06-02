"use client";

// export default function WriteupPassword() {
//   return (
//     <dialog id="writeupPasswordModal" className="rounded-md bg-bg-800">
//       <div className="">
//         <h3 className="font-bold text-lg">Enter Password</h3>
//         <p className="py-4">
//           HTB writeups can only be made public once the machine has been
//           retired.
//         </p>
//       </div>
//       <form method="dialog" className="">
//         <button>close</button>
//       </form>
//     </dialog>
//   );
// }

import React, { useEffect } from "react";
import ReactModal from "react-modal";

interface Props {
  children: React.ReactNode;
  isOpen: boolean;
  onClose: () => void;
}

const Modal: React.FC<Props> = ({ children, isOpen, onClose }) => {
  useEffect(() => {
    isOpen && (document.body.style.overflow = "hidden");
    !isOpen && (document.body.style.overflow = "unset");
  }, [isOpen]);

  function handleOverlayClick(e: React.MouseEvent<HTMLDivElement, MouseEvent>) {
    e.stopPropagation();
    onClose();
  }

  return (
    <ReactModal
      className="outline-none"
      overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center outline-none"
      ariaHideApp={false}
      shouldCloseOnOverlayClick={true}
      onAfterClose={onClose}
      isOpen={isOpen}
    >
      <div
        className="fixed inset-0 bg-opacity-50 flex items-center justify-center outline-none z-10 w-full h-full"
        onClick={handleOverlayClick}
      >
        <section
          className="bg-bg-800 rounded-md"
          onClick={(e) => e.stopPropagation()} // Add this line to stop event propagation
        >
          {children}
        </section>
      </div>
    </ReactModal>
  );
};

export default Modal;
