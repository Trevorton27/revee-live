export default function AccessPage() {
  return (
    <div className="bg-[#313131] min-h-[60vh] py-12 px-4 text-white">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold mb-6 text-center">アクセス</h1>

        {/* Phone */}
        <div className="text-center mb-8">
          <p className="text-lg">お電話でのお問い合わせ</p>
          <a href="tel:0886577737" className="text-3xl font-bold text-[#ff771d] hover:underline">
            088-657-7737
          </a>
        </div>

        {/* Map */}
        <div className="mb-8 w-full aspect-video">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d824.1!2d134.5405287!3d34.0534334!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x355180eeea3fffff%3A0x1!2zUmV2ZWU!5e0!3m2!1sja!2sjp!4v1699900000000!5m2!1sja!2sjp"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Revee 美容室 地図"
          />
        </div>

        {/* Business Info */}
        <div className="space-y-3 text-base text-center">
          <p>〒770-8064 徳島市城南町3丁目1314-2</p>
          <p>TEL: 088-657-7737</p>
          <p>営業時間: 平日 9:00 ～ 19:00</p>
          <p>土日・祝日: 8:30 ～ 18:00</p>
          <p>定休日: 毎週月曜日（美容室のみ予約優先）</p>
        </div>
      </div>
    </div>
  );
}
