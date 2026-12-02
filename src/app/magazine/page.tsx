import Link from "next/link";
import Image from "next/image";
import DecryptedText from "@/components/DecryptedText";
import { prisma } from "@/lib/prisma";

export const dynamic = 'force-dynamic';

function isConfiguredNextImageSrc(src: string): boolean {
  if (src.startsWith("/")) return true;
  try {
    const { protocol, hostname } = new URL(src);
    return (
      protocol === "https:" &&
      (hostname === "images.unsplash.com" ||
        hostname === "8brkwckz0zwemks0.public.blob.vercel-storage.com")
    );
  } catch {
    return false;
  }
}

export default async function MagazinePage() {
  let magazines: Awaited<ReturnType<typeof prisma.magazine.findMany>> = [];
  let loadError = false;

  try {
    magazines = await prisma.magazine.findMany({
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    console.error("Error fetching magazines:", error);
    loadError = true;
  }

  return (
    <div className="w-full bg-[#e5e0d3] text-[#14120e]">
      {/* Inverted Black Header Banner */}
      <section className="w-full bg-[#14120e] text-[#e5e0d3] pt-32 sm:pt-40 pb-8 sm:pb-12 px-4 sm:px-8 border-b border-[#14120e]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-sans text-[11px] uppercase tracking-[0.25em] text-[#c83a1a] font-bold block mb-1">
              CAMPUS PRINT & DIGITAL ARCHIVES
            </span>
            <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl uppercase tracking-tighter text-[#e5e0d3]">
              <DecryptedText
                text="THE MAGAZINE"
                animateOn="view"
                speed={40}
                maxIterations={8}
                sequential={true}
                revealDirection="center"
                className="text-[#e5e0d3]"
                encryptedClassName="text-[#c83a1a]"
              />
            </h1>
          </div>
          <p className="font-serif text-sm sm:text-base text-[#e5e0d3]/70 max-w-sm">
            Quarterly editorial publications featuring student research,
            investigative journalism, art, and poetry.
          </p>
        </div>
      </section>

      {/* Editorial Statement */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-8 border-b border-[#14120e]/20">
        <div className="flex items-baseline gap-3 text-sm font-sans uppercase tracking-[0.2em] text-[#14120e]/70">
          <span className="text-[#c83a1a]">✦</span>
          <span>
            Official issues published and distributed across MAKAUT affiliated
            colleges
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {loadError ? (
            <div className="col-span-1 md:col-span-2 text-center py-20 border border-[#14120e]/20 bg-[#eae5d9] px-6">
              <span className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-[#14120e]/30 block mb-4">
                Archive Temporarily Unavailable
              </span>
              <p className="font-serif text-base text-[#14120e]/60 max-w-md mx-auto">
                Unable to reach the magazine archive right now. Please try refreshing in a moment.
              </p>
            </div>
          ) : magazines.length === 0 ? (
            <div className="col-span-1 md:col-span-2 text-center py-20">
              <span className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-[#14120e]/20 block mb-4">
                No Issues Yet
              </span>
              <p className="font-serif text-base text-[#14120e]/50">
                Published magazines will appear here once uploaded by the
                editorial board.
              </p>
            </div>
          ) : (
            magazines.map((mag) => (
              <div
                key={mag.id}
                className="border border-[#14120e]/30 bg-[#eae5d9] p-6 sm:p-8 flex flex-col justify-between group hover:border-[#14120e] transition-colors"
              >
                <div>
                  {/* Magazine Cover Frame */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#14120e] bg-[#14120e] text-[#e5e0d3] p-6 sm:p-8 flex flex-col justify-between mb-6">
                    {mag.coverImage ? (
                      isConfiguredNextImageSrc(mag.coverImage) ? (
                        <Image
                          src={mag.coverImage}
                          alt={`${mag.title} cover`}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover opacity-30 group-hover:opacity-50 transition-opacity"
                        />
                      ) : (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={mag.coverImage}
                          alt={`${mag.title} cover`}
                          className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-50 transition-opacity"
                        />
                      )
                    ) : null}
                    <div className="relative z-10 flex justify-between items-start">
                      <span className="bg-[#c83a1a] text-[#e5e0d3] text-[9px] font-sans font-bold uppercase tracking-widest px-2 py-0.5">
                        {mag.volume}
                      </span>
                      <span className="font-mono text-xs text-[#e5e0d3]/60">
                        EDITION // {mag.year}
                      </span>
                    </div>

                    <div className="relative z-10 text-center my-auto">
                      <span className="font-sans text-xs uppercase tracking-[0.2em] font-semibold text-[#e5e0d3]/60 block mb-1">
                        The RCC Talkies
                      </span>
                      <h3 className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-[#e5e0d3]">
                        {mag.title}
                      </h3>
                    </div>

                    <div className="relative z-10 flex justify-between items-end text-[10px] font-sans uppercase tracking-widest text-[#e5e0d3]/50">
                      <span>RCCIIT, Kolkata</span>
                      <span>Quarterly Issue</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-display text-xl sm:text-2xl uppercase tracking-tight text-[#14120e]">
                      {mag.volume} — {mag.title}
                    </span>
                    <span className="bg-[#c83a1a] text-[#e5e0d3] text-[9px] font-sans font-bold uppercase tracking-widest px-1.5 py-0.5">
                      {mag.year}
                    </span>
                  </div>

                  <p className="font-serif text-base text-[#14120e]/85 leading-relaxed">
                    {mag.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#14120e]/20 flex items-center justify-between">
                  <span className="text-xs font-sans uppercase tracking-widest text-[#14120e]/60 font-semibold">
                    Flipbook Reader
                  </span>
                  <Link
                    href={`/magazine/${mag.id}`}
                    className="inline-flex items-center gap-2 bg-[#14120e] text-[#e5e0d3] font-display text-base uppercase tracking-tight px-4 py-2 hover:bg-[#c83a1a] transition-colors"
                  >
                    <span>Read Issue</span>
                    <span>↗</span>
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* ── Student Achievements Section Below Magazine Issues ── */}
      <section className="border-t-2 border-[#14120e]/20 bg-[#ded8c7]/40 py-12 px-4 sm:px-8 relative overflow-hidden">
        {/* Subtle ambient mask.png texture */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-multiply pointer-events-none"
          style={{ backgroundImage: "url('/mask.png')" }}
        />

        <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 border-2 border-[#14120e] bg-[#f5efe2] p-6 sm:p-10 shadow-[6px_6px_0px_#14120e]">
          <div className="space-y-2 max-w-xl">
            <span className="font-mono text-xs uppercase tracking-[0.25em] font-bold text-[#c83a1a] block">
              ✦ FEATURED IN PRINT & PERMANENT ARCHIVE ✦
            </span>
            <h3 className="font-serif text-2xl sm:text-4xl font-bold uppercase tracking-tight text-[#14120e]">
              Student Achievements Registry
            </h3>
            <p className="font-serif text-sm sm:text-base text-[#14120e]/75 leading-relaxed">
              Outstanding student milestones and competition triumphs are featured directly in our upcoming print magazine editions. Submit your story to the editorial board.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/acheivements#submit-section"
              className="px-5 py-3 bg-[#942617] text-[#f4efe4] font-mono text-xs uppercase tracking-widest font-bold hover:bg-[#7b1e11] transition-colors shadow-[2px_2px_0px_#14120e]"
            >
              Submit Achievement →
            </Link>
            <Link
              href="/acheivements"
              className="px-5 py-3 border-2 border-[#14120e] text-[#14120e] font-mono text-xs uppercase tracking-widest font-bold hover:bg-[#14120e] hover:text-[#e5e0d3] transition-colors shadow-[2px_2px_0px_#14120e]"
            >
              Explore Hall of Fame ↗
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
