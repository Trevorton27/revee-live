import ImageSlider from "@/components/ImageSlider";

export default function HomePage() {
  return (
    <>
      {/* ── 1. SHOWCASE: full-width exterior building background ── */}
      <section
        className="w-full bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/showcase-bg.jpg')", minHeight: "340px" }}
      />

      {/* ── 2. INFO BAR (desktop) ── */}
      <section
        id="info-intro"
        className="hidden md:block bg-[#ff771d] text-center text-white"
        style={{ paddingTop: '12px', paddingBottom: 0, marginTop: 0 }}
      >
        <h1
          className="text-[50px] leading-none mb-0"
          style={{ fontFamily: "var(--font-courgette), cursive", fontWeight: 400 }}
        >
          Revee 美容室・理容室
        </h1>
        <h2
          className="text-[30px] font-medium"
          style={{ fontFamily: "var(--font-courgette), cursive" }}
        >
          Since 2013
        </h2>
        <p className="text-[16px] pb-3">
          <a
            href="https://www.google.com/maps/place/Riivi/@34.0534378,134.53834"
            className="text-white hover:text-[#526270]"
          >
            〒770-8064 徳島市城南町3丁目1314-2
          </a>
          {" | "}
          <a href="tel:0886577737" className="text-white hover:text-[#526270]">
            TEL 088-657-7737
          </a>
        </p>
      </section>

      {/* ── 2. INFO BAR (mobile) ── */}
      <section className="md:hidden bg-white py-4 text-center">
        <h1
          className="text-[27px] text-[#ff771d]"
          style={{ fontFamily: "var(--font-courgette), cursive" }}
        >
          Revee 美容室・理容室
        </h1>
        <h2
          className="text-[20px] text-[#ff771d] font-medium"
          style={{ fontFamily: "var(--font-courgette), cursive" }}
        >
          Since 2013
        </h2>
        <p className="text-sm mt-1">
          <a
            href="https://www.google.com/maps/place/Riivi/@34.0534378,134.53834"
            className="text-[#ff771d]"
          >
            〒770-8064 徳島市城南町3丁目1314-2
          </a>
          {" | "}
          <a href="tel:0886577737" className="text-[#ff771d]">
            TEL 088-657-7737
          </a>
        </p>
      </section>

      {/* ── 3. MAINTOP: dark bg with interior image ── */}
      <section
        className="w-full py-10 px-4"
        style={{
          backgroundImage: "url('/maintop-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundColor: "rgba(37,57,70,0.88)",
          backgroundBlendMode: "multiply",
        }}
      >
        <div className="max-w-[900px] mx-auto space-y-10">

          {/* Notice 2: Price revision */}
          <div className="text-white text-center px-5 py-6 bg-black/30">
            <h2 className="text-lg font-bold mb-3">[料金改正のお知らせ]</h2>
            <p className="text-base leading-relaxed">
              謹啓　いつも一方ならぬお引き立てにあずかり、厚く御礼申し上げます。<br />
              さて、誠に心苦しいお知らせでは有りますが、ご承知のように材料等の上昇により、どうしても採算が合わなくなりました。<br />
              つきましては、誠に不本意ながら、理容カットメニューを８月１日より200円〜300円UPさせていただきます。<br /><br />
              今後もより一層のサービスレベルの向上に取り組み、さらなる誠心誠意でお客様にご満足していただけるよう頑張ってまいりますので、ご了承くださいますよう、よろしくお願いします。<br />
              　　　　リィヴィ
            </p>
          </div>

          {/* Philosophy bullets */}
          <ul>
            {[
              "当店リィブィでは、お客様一人ひとりのニーズに合わせた、カウンセリングをさせていただきます。",
              "『一人でも多くのお客様に、キレイになっていただきたい！！』という思いで、キレイを保つ為に、気軽に何度でもご来店いただける、適正価格でさせていただいています。",
              "当店で使用している商品は、安心で安全な商品を取り扱っています。",
              "技術保証は、10日間まで保証いたします。",
            ].map((text) => (
              <li
                key={text}
                className="flex items-start gap-3"
                style={{
                  color: "white",
                  fontSize: "20px",
                  fontWeight: 500,
                  padding: "0.8em",
                  lineHeight: 1.3,
                }}
              >
                <span style={{ color: "#ff771d", flexShrink: 0 }}>☆</span>
                <span>{text}</span>
              </li>
            ))}
          </ul>

          {/* Smart Slider */}
          <div className="flex justify-center">
            <ImageSlider />
          </div>

        </div>
      </section>
    </>
  );
}
