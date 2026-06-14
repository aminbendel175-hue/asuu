import { Palette, Award, Heart } from 'lucide-react';

const stats = [
  { label: 'Karya Selesai', value: '50+' },
  { label: 'Koleksi Terjual', value: '10+' },
  { label: 'Tahun Berkarya', value: '5+' },
];

const values = [
  {
    icon: Palette,
    title: 'Impressionisme',
    desc: 'Gaya ekspresi warna dan emosi',
  },
  {
    icon: Award,
    title: 'Certification of Authenticator',
    desc: 'Karya asli dan terverifikasi',
  },
  {
    icon: Heart,
    title: 'Original Art Painting',
    desc: 'Karya orisinal penuh makna',
  },
];

export default function About() {
  return (
    <section id="about" className="py-28 px-6 lg:px-10 bg-[#0f0f0f]">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-white/40 text-xs tracking-[0.3em] uppercase mb-4">
            Story
          </p>
          <h2 className="text-white text-4xl md:text-5xl font-bold">
            About
          </h2>
          <div className="w-16 h-px bg-white/20 mx-auto mt-6" />
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* IMAGE */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden">
              <img
                src="/images/about-art.jpg"
                alt="About NFGallery"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute -bottom-6 -right-6 bg-white text-black rounded-2xl p-6 shadow-2xl hidden md:block">
              <p className="text-3xl font-bold">5+</p>
              <p className="text-sm text-black/60 font-light">
                Tahun Berkarya
              </p>
            </div>
          </div>

          {/* TEXT */}
          <div>
            <h3 className="text-white text-3xl md:text-4xl font-bold leading-snug mb-6">
              Are You Happy Today <br />
              <span className="italic font-light text-white/70">
                Reflected in My Art
              </span>
            </h3>

            <p className="text-white/60 text-base font-light leading-relaxed mb-8">
              Hallo, Saya Nur Fatah, seorang seniman yang menjadikan pengalaman,
              alam dan kehidupan sebagai bahasa utama dalam berkarya. Setiap
              lukisan lahir dari ruang hening antara pikiran dan perasaan,
              tempat di mana makna tidak lagi dijelaskan, melainkan dirasakan.
              Karya-karya saya adalah jejak perjalanan saya dalam memahami diri
              sendiri; tentang emosi yang tak selalu bisa diucapkan, namun tetap
              hidup dalam warna dan bentuk yang saya hadirkan.
            </p>

            {/* STATS */}
            <div className="flex gap-8 mb-10">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="text-white text-3xl font-bold">{s.value}</p>
                  <p className="text-white/40 text-xs font-light mt-1">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            {/* VALUES */}
            <div className="flex flex-col gap-4">
              {values.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-white/70" />
                  </div>

                  <div>
                    <p className="text-white font-semibold text-sm">
                      {title}
                    </p>
                    <p className="text-white/40 text-sm font-light">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}