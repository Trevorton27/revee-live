const kitsukePricing = [
  { name: "浴衣", price: "¥3,300" },
  { name: "付け上げ", price: "¥6,600" },
  { name: "振り袖", price: "¥8,800" },
  { name: "はかま", price: "¥6,600" },
  { name: "七五三", price: "¥3,850" },
  { name: "七五三(ﾒｲｸ･ｾｯﾄ)", price: "¥4,400" },
];

export default function KitsukePage() {
  return (
    <div className="bg-[#313131] min-h-[60vh] py-12 px-4 text-white">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold mb-2 text-center">着付け</h1>
        <p className="text-center text-gray-400 mb-10 text-sm">すべて税込み価格です</p>

        <div className="mb-8">
          <h2 className="text-lg font-bold border-b border-[#ff771d] pb-1 mb-3 text-[#ff771d]">
            着付け料金
          </h2>
          <table className="w-full text-sm">
            <tbody>
              {kitsukePricing.map((item, i) => (
                <tr key={item.name} className={i % 2 === 0 ? "bg-white/5" : ""}>
                  <td className="py-2 px-3">{item.name}</td>
                  <td className="py-2 px-3 text-right font-medium">{item.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
