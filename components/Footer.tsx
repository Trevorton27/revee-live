export default function Footer() {
  return (
    <footer className="bg-[#ff771d] pt-[30px] pb-6 mt-auto">
      <div className="max-w-screen-xl mx-auto px-4">
        {/* Desktop: 3 columns, Mobile: stacked centered */}
        <div className="flex flex-col items-center md:grid md:grid-cols-3 md:items-start text-white text-center text-sm leading-relaxed">
          {/* Spacer column */}
          <div className="hidden md:block" />

          {/* Center column */}
          <div className="flex flex-col items-center gap-1">
            <p>〒770-8064 徳島市城南町3丁目1314-2</p>
            <p>TEL 088-657-7737</p>
            <p>営業時間/9:00～19:00・日祝8：30～18:00</p>
            <p>定休日/毎週月曜日　美容室のみ予約優先</p>
            <p className="mt-2">Copyright © 2026 - Created by Trevor Mearns.</p>
          </div>

          {/* Spacer column */}
          <div className="hidden md:block" />
        </div>
      </div>
    </footer>
  );
}
