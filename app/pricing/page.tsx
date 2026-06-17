import Link from "next/link";

const categories = [
  { label: "女性料金", href: "/womens", desc: "カット・パーマ・カラー・トリートメント等" },
  { label: "女性シェービング", href: "/bridal-shaving", desc: "顔・全身シェービング・ブライダルコース" },
  { label: "男性料金", href: "/mens", desc: "カット・パーマ・カラー等" },
  { label: "着付け", href: "/kitsuke", desc: "着物着付け・ヘアセット" },
];

export default function PricingPage() {
  return (
    <div className="bg-[#313131] min-h-[60vh] py-12 px-4 text-white">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-2xl font-bold mb-2 text-center">料金案内</h1>
        <p className="text-center text-gray-300 mb-10">各サービスの料金をご確認ください</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              className="block bg-[#253946] hover:bg-[#ff771d] transition-colors p-6 rounded text-center group"
            >
              <h2 className="text-xl font-bold mb-2">{cat.label}</h2>
              <p className="text-sm text-gray-300 group-hover:text-white">{cat.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
