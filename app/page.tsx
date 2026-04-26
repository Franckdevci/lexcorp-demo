export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="max-w-screen-xl mx-auto px-6 py-24 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1">
          <h1 className="text-4xl font-bold text-black mb-6">LexCorp</h1>
          <p className="text-base text-gray-800 leading-relaxed max-w-lg">
            At LexCorp, we are dedicated to providing innovative solutions and
            services that empower our clients to achieve their business goals.
            With a focus on excellence and a commitment to customer
            satisfaction, we strive to be a trusted partner in your success.
          </p>
        </div>

        {/* Image placeholder — replace with <Image> when asset is ready */}
        <div className="flex-shrink-0 w-full md:w-[523px] h-[229px] bg-gray-200 rounded" />
      </section>
    </main>
  );
}
