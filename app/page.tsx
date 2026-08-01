export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section — image left, text right */}
      <section className="max-w-[1128px] mx-auto px-6 pt-[86px] pb-16 flex flex-col md:flex-row items-center gap-[58px]">
        <div className="flex-shrink-0 w-full md:w-[523px] h-[229px] bg-[#d9d9d9]" />
        <p className="text-[12px] text-black leading-normal md:max-w-[518px]">
          At LexCorp, we are dedicated to providing innovative solutions and services that empower
          our clients to achieve their business goals. With a focus on excellence and a commitment
          to customer satisfaction, we strive to be a trusted partner in your success.
        </p>
      </section>

      {/* Standalone text section */}
      <section className="max-w-[1128px] mx-auto px-6 pb-8">
        <p className="text-[12px] text-black leading-normal md:max-w-[518px]">
          At LexCorp, we are dedicated to providing innovative solutions and services that empower
          our clients to achieve their business goals. With a focus on excellence and a commitment
          to customer satisfaction, we strive to be a trusted partner in your success.
        </p>
      </section>

      {/* Services Section — image left, text right */}
      <section className="max-w-[1128px] mx-auto px-6 pb-16 flex flex-col md:flex-row items-start gap-[105px]">
        <div className="flex-shrink-0 w-full md:w-[336px] h-[200px] bg-[#d9d9de] flex items-center justify-center">
          <div className="bg-[#b2b2ba] rounded-[12px] size-12 flex items-center justify-center">
            <span className="text-[22px]">📷</span>
          </div>
        </div>
        <p className="text-[12px] text-black leading-normal md:max-w-[518px]">
          At LexCorp, we are dedicated to providing innovative solutions and services that empower
          our clients to achieve their business goals. With a focus on excellence and a commitment
          to customer satisfaction, we strive to be a trusted partner in your success.
        </p>
      </section>

      {/* News Section */}
      <section className="max-w-[1128px] mx-auto px-6 pb-24">
        <h2 className="text-[28px] font-bold text-[#14141a]">Dernières actualités</h2>
        <p className="text-[15px] text-[#737380] mt-2">
          Restez informé des dernières innovations et actualités LexCorp
        </p>
        <hr className="mt-6 mb-8 border-gray-200" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 — filled */}
          <div className="bg-white rounded-2xl shadow-[0px_4px_24px_0px_rgba(0,0,0,0.1)] overflow-hidden">
            <div className="bg-[#d9d9de] h-[200px] flex items-center justify-center">
              <div className="bg-[#b2b2ba] rounded-[12px] size-12 flex items-center justify-center">
                <span className="text-[22px]">📷</span>
              </div>
            </div>
            <div className="flex flex-col gap-3 px-6 py-5">
              <span className="inline-flex items-center px-[10px] py-1 rounded-full bg-[#edf2ff] text-[#4063ed] text-[11px] font-semibold tracking-[0.5px] w-fit">
                Technologie
              </span>
              <h3 className="text-[18px] font-bold text-[#14141a] leading-[26px]">
                L&apos;IA révolutionne le design produit en 2026
              </h3>
              <p className="text-[13px] text-[#6b6b78] leading-[20px]">
                Les outils d&apos;intelligence artificielle transforment la façon dont les équipes
                product design créent et itèrent leurs interfaces.
              </p>
              <hr className="border-gray-200" />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="size-8 rounded-full bg-[#b2b2ba]" />
                  <span className="text-[12px] font-medium text-[#26262e]">Sophie Martin</span>
                </div>
                <span className="text-[12px] text-[#9999a6]">26 avr. 2026</span>
              </div>
            </div>
          </div>
          {/* Card 2 — placeholder */}
          <div className="bg-white rounded-2xl shadow-[0px_4px_24px_0px_rgba(0,0,0,0.1)] h-[440px]" />
          {/* Card 3 — placeholder */}
          <div className="bg-white rounded-2xl shadow-[0px_4px_24px_0px_rgba(0,0,0,0.1)] h-[440px]" />
        </div>
      </section>
    </main>
  );
}
