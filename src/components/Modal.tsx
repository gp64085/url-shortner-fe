import type { FunctionComponent, ReactNode } from "react";

interface ModalProps {
  title: string;
  children: ReactNode;
  isOpen: boolean;
  onClose: () => void;
}

export const Modal: FunctionComponent<ModalProps> = ({
  title,
  children,
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="px-6 py-4 border-b border-gray-100 flex flex-col justify-between items-center bg-gray-50/50">
          <div className="w-full flex justify-between items-center">
            <h3 className="font-bold text-blue-600 text-lg">{title}</h3>
            <button
              className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
              onClick={onClose}
            >
              X
            </button>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};
