type PricingItem = { name: string; price: string; note?: string };
type PricingCategory = { category: string; items: PricingItem[] };

const womensPricing: PricingCategory[] = [
  {
    category: "カット",
    items: [
      { name: "ヘアカット(ブロー込)", price: "¥2,860" },
      { name: "ガールズ小学6年生まで", price: "¥1,540", note: "シャンプー +¥660" },
      { name: "中学生", price: "¥1,870", note: "シャンプー +¥550" },
      { name: "高校生", price: "¥2,200", note: "シャンプー +¥550" },
    ],
  },
  {
    category: "パーマ",
    items: [
      { name: "クリニックパーマ", price: "¥6,270" },
      { name: "ハイクリニックパーマ", price: "¥7,260" },
      { name: "ゆるふわエアーウェーブ", price: "¥9,900" },
      { name: "うるおい縮毛矯正", price: "¥8,900" },
      { name: "クリニック縮毛矯正", price: "¥10,000" },
      { name: "シルキーストレート", price: "¥11,200" },
      { name: "ストレート モコモコスムージー", price: "¥4,536" },
    ],
  },
  {
    category: "カラー",
    items: [
      { name: "プレミアム艶カラー", price: "¥5,150" },
      { name: "プリンセスカラー", price: "¥4,620" },
      { name: "グレイカラー", price: "¥3,850" },
      { name: "マニキュア", price: "¥4,620" },
      { name: "ハーブカラー", price: "¥5,280" },
    ],
  },
  {
    category: "アップ料金",
    items: [
      { name: "アップ", price: "¥3,600" },
      { name: "ハーフアップ", price: "¥3,600" },
      { name: "アップ(お団子)", price: "¥1,650" },
      { name: "アップ(子供)", price: "¥2,300" },
      { name: "ハーフアップ(子供)", price: "¥2,040" },
      { name: "アップ(成人式)", price: "¥4,950" },
    ],
  },
  {
    category: "長さ料金",
    items: [
      { name: "Mサイズ", price: "+¥550" },
      { name: "Lサイズ", price: "+¥1,100" },
      { name: "LLサイズ", price: "+¥2,200" },
    ],
  },
];

export default function WomensPage() {
  return (
    <div className="bg-[#313131] min-h-[60vh] py-12 px-4 text-white">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold mb-2 text-center">女性料金</h1>
        <p className="text-center text-gray-300 mb-2 text-sm italic">
          『一人でも多くのお客様にキレイになっていただきたい』
        </p>
        <p className="text-center text-gray-400 mb-10 text-sm">すべて税込み価格です</p>

        {womensPricing.map((section) => (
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
