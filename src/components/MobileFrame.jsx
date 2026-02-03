export default function MobileFrame({ children }) {
  return (
    <div className="min-h-screen bg-calm-navy-dark flex items-center justify-center p-4">
      {/* Phone frame container */}
      <div className="relative w-full max-w-[390px] h-[844px] max-h-[90vh] bg-calm-navy-dark rounded-[3rem] shadow-2xl overflow-hidden border-[8px] border-gray-800">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-gray-800 rounded-b-2xl z-50" />

        {/* Status bar */}
        <div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-calm-navy-dark/80 to-transparent z-40 flex items-center justify-between px-8 pt-1">
          <span className="text-xs font-medium text-calm-text">9:41</span>
          <div className="flex items-center gap-1">
            <svg className="w-4 h-4 text-calm-text" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12.33 4.67L18 10.33V18H6V10.33l5.67-5.66.66-.66v.66z" />
            </svg>
            <svg className="w-4 h-4 text-calm-text" fill="currentColor" viewBox="0 0 24 24">
              <path d="M2 17h2v4h16v-4h2v6H2v-6zm3-1h2v-4h10v4h2V9H5v7zm5-14h4v11h-4V2z" />
            </svg>
            <div className="w-6 h-3 bg-calm-text rounded-sm relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 -right-[2px] w-[2px] h-2 bg-calm-text rounded-r-sm" />
            </div>
          </div>
        </div>

        {/* App content */}
        <div className="h-full w-full overflow-hidden pt-12">
          {children}
        </div>

        {/* Home indicator */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-calm-text/30 rounded-full" />
      </div>
    </div>
  );
}
