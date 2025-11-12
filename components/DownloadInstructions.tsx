
import React from 'react';

const Kbd: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <kbd className="bg-white text-gray-800 py-0.5 px-1.5 border border-gray-300 rounded-md shadow-sm font-mono text-xs">
    {children}
  </kbd>
);

const PrintIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" className="mt-1 flex-shrink-0">
        <polyline points="6 9 6 2 18 2 18 9"></polyline>
        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
        <rect x="6" y="14" width="12" height="8"></rect>
    </svg>
);


const DownloadInstructions: React.FC = () => {
  return (
    <div className="bg-yellow-50 border-r-4 border-yellow-500 rounded-lg p-3 sm:p-4 mt-4 sm:mt-6">
      <div className="flex items-start gap-2 sm:gap-3">
        <PrintIcon />
        <div>
          <h4 className="font-bold text-yellow-900 mb-1 sm:mb-2 text-sm sm:text-base">طرق بديلة لحفظ الصور</h4>
          <div className="text-xs sm:text-sm text-yellow-800 space-y-1">
            <p className="font-semibold">إذا لم يعمل زر التحميل:</p>
            <ul className="list-disc mr-4 sm:mr-5 space-y-2">
              <li>
                <strong>Win:</strong> اضغط <Kbd>Print Screen</Kbd> ثم الصق في الرسام
              </li>
              <li>
                <strong>Win:</strong> استخدم <Kbd>Win</Kbd> + <Kbd>Shift</Kbd> + <Kbd>S</Kbd>
              </li>
              <li>
                <strong>Mac:</strong> اضغط <Kbd>Cmd</Kbd> + <Kbd>Shift</Kbd> + <Kbd>4</Kbd>
              </li>
              <li>
                <strong>Chrome:</strong> انقر بزر الماوس الأيمن → "حفظ الصورة باسم"
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DownloadInstructions;
