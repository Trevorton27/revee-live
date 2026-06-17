export default function BridalShavingPage() {
  return (
    <div className="bg-[#313131] min-h-[60vh] py-12 px-4 text-white">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold mb-2 text-center">女性シェービング</h1>
        <p className="text-center text-gray-400 mb-10 text-sm">すべて税込み価格です</p>

        {/* Wedding Course */}
        <div className="mb-8">
          <h2 className="text-lg font-bold border-b border-[#ff771d] pb-1 mb-3 text-[#ff771d]">
            ウェディングコース
          </h2>
          <table className="w-full text-sm">
            <tbody>
              <tr className="bg-white/5">
                <td className="py-2 px-3">
                  ウェディングコース
                  <span className="block text-gray-400 text-xs mt-0.5">
                    クレンジング＋アンチエイジング（角質除去・フェイスシェービング・パック）＋うなじシェービング（深め）＋二の腕＋デコルテ（鎖骨周り）
                  </span>
                </td>
                <td className="py-2 px-3 text-right font-medium align-top">¥11,000</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Whitening */}
        <div className="mb-8">
          <h2 className="text-lg font-bold border-b border-[#ff771d] pb-1 mb-3 text-[#ff771d]">
            ホワイトニング
          </h2>
          <table className="w-full text-sm">
            <tbody>
              <tr className="bg-white/5">
                <td className="py-2 px-3">
                  ホワイトニング
                  <span className="block text-gray-400 text-xs mt-0.5">
                    お肌の色が1トーンから2トーン色が白くなります。眉毛の長さ・バランス調整含む。
                  </span>
                </td>
                <td className="py-2 px-3 text-right font-medium align-top">¥1,800</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Anti-Aging Shaving */}
        <div className="mb-8">
          <h2 className="text-lg font-bold border-b border-[#ff771d] pb-1 mb-3 text-[#ff771d]">
            アンチエイジングシェービング
          </h2>
          <table className="w-full text-sm">
            <tbody>
              <tr className="bg-white/5">
                <td className="py-2 px-3">
                  アンチエイジングシェービング
                  <span className="block text-gray-400 text-xs mt-0.5">
                    チタン製器具で超音波角質除去後、保湿パック。お肌がつるつるぴかぴかになります。眉毛調整含む。
                  </span>
                </td>
                <td className="py-2 px-3 text-right font-medium align-top">¥2,500</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Staff note */}
        <div className="text-sm text-gray-400 mt-8 space-y-1">
          <p>※ 平日：男性スタッフが担当いたします。</p>
          <p>※ 土日祝：女性スタッフが予約対応いたします（女性スタッフが不在の場合は男性スタッフが担当）。</p>
        </div>
      </div>
    </div>
  );
}
