import React from 'react';
import { IoCheckmarkCircle } from 'react-icons/io5';
import { MdClose } from 'react-icons/md';

const CustomSuccessSnackbar = React.forwardRef(
  ({ message, snackbarKey, closeSnackbar }, ref) => {
    return (
      <div
        ref={ref}
        className="flex items-center justify-between gap-4 bg-white rounded-xl shadow-lg border-l-4 border-green-500 p-4 min-w-75 max-w-105 transition-all duration-300 hover:shadow-xl"
      >
        <div className="flex items-center gap-3">
          <IoCheckmarkCircle className="text-green-500 text-2xl shrink-0" />
          <span className="text-gray-800 font-medium text-sm leading-tight">
            {message}
          </span>
        </div>
        <button
          onClick={() => closeSnackbar(snackbarKey)}
          className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-gray-100"
          aria-label="Close"
        >
          <MdClose className="text-xl" />
        </button>
      </div>
    );
  }
);

CustomSuccessSnackbar.displayName = 'CustomSuccessSnackbar';

export default CustomSuccessSnackbar;