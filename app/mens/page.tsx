type PricingItem = { name: string; price: string; note?: string };
type PricingCategory = { category: string; note?: string; items: PricingItem[] };

const mensPricing: PricingCategory[] = [
  {
    category: "カット（シャンプーなし）",
    items: [
      { name: "カットのみ", price: "¥2,300" },
      { name: "カットシャンプー", price: "¥2,500" },
      { name: "カット", price: "¥2,800" },
      { name: "シルバー（65歳以上）", price: "¥2,200" },
    ],
  },
  {
    category: "カット（シャンプー・顔剃り・整髪込み）",
    items: [
      { name: "カット", price: "¥2,530" },
      { name: "シルバー", price: "¥1,980" },
    ],
  },
  {
    category: "学生料金",
    items: [
      { name: "高校生", price: "¥2,200" },
      { name: "中学生", price: "¥1,900" },
      { name: "ボーイズ（小学生以上）", price: "¥1,500" },
    ],
  },
  {
    category: "パーマ",
    items: [
      { name: "メンズパーマ", price: "¥3,850", note: "カット別" },
      { name: "アイロンパーマ", price: "¥7,100", note: "カット・シャンプー・整髪込み" },
      { name: "ネオパーマ", price: "¥7,100", note: "カット・シャンプー・整髪込み" },
      { name: "ネオパーマ(ハーフ)", price: "¥6,000" },
    ],
  },
  {
    category: "縮毛矯正",
    items: [
      { name: "縮毛矯正", price: "¥8,900〜", note: "カット別" },
      { name: "縮毛矯正(前髪)", price: "¥3,520〜" },
    ],
  },
  {
    category: "その他",
    items: [
      { name: "シャンプーシェービング", price: "¥1,650" },
      { name: "メンズカラー", price: "¥2,860〜" },
      { name: "ボカシカラー", price: "¥1,210" },
    ],
  },
  {
    category: "長さ料金",
    items: [
      { name: "メンズミディアム", price: "+¥550" },
      { name: "メンズロング", price: "+¥1,100" },
    ],
  },
];

export default function MensPage() {
  return (
    <div className="bg-[#313131] min-h-[60vh] py-12 px-4 text-white">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold mb-2 text-center">男性料金</h1>
        <p className="text-center text-gray-300 mb-2 text-sm italic">
          何度でも気軽にご来店いただけるようリーズナブルな価格設定にしています
        </p>
        <p className="text-center text-gray-400 mb-10 text-sm">すべて税込み価格です</p>

        {mensPricing.map((section) => (
          <div key={section.category} className="mb-8">
            <h2 className="text-lg font-bold border-b border-[#ff771d] pb-1 mb-3 text-[#ff771d]">
              {section.category}
            </h2>
            <table className="w-full text-sm">
              <tbody>
                {section.items.map((item, i) => (
                  <tr key={item.name} className={i % 2 === 0 ? "bg-white/5" : ""}>
                    <td className="py-2 px-3">
                      {item.name}
                      {item.note && (
                        <span className="text-gray-400 text-xs ml-2">({item.note})</span>
                      )}
                    </td>
                    <td className="py-2 px-3 text-right font-medium">{item.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  );
}
