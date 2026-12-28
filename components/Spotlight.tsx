import Image from "next/image";

export default function Spotlight() {
  return (
    <section id="spotlight" className="bg-white pb-16 sm:pb-24">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Rounded Portrait/Field Photo */}
          <div className="md:col-span-5">
            <div className="overflow-hidden rounded-2xl shadow-soft bg-slate-100 aspect-[4/3] sm:aspect-[16/12] relative">
              <Image
                src="/scientist-looking-green-sapling-medical-experiment - Copy.jpg"
                alt="Scientist examining green sapling for environmental research"
                fill
                className="object-cover object-center hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
          </div>

          {/* Right Editorial Story & Attribution */}
          <div className="md:col-span-7 lg:pl-2">
            <h3 className="text-[#1B1446] font-bold text-2xl sm:text-[27px] leading-[1.25] tracking-[-0.015em] max-w-lg">
              Supporting researchers to advance environmental knowledge
            </h3>

            <p className="mt-4 font-body text-[#525866] text-[13.5px] sm:text-[14px] leading-[1.72] max-w-xl">
              Students and professionals conducting research on biodiversity and the environment receive comprehensive support through our programs. We provide free fieldwork materials rental, technical services for research planning and analysis, and opportunities to publish with waived publication costs. Through competitive applications, selected researchers gain access to capacity building programs that ensure their work contributes to environmental knowledge across Rwanda, East Africa, and Africa.
            </p>

            <div className="mt-6 pt-1">
              <p className="text-[#1B1446] font-bold text-[13px]">
                Research Support Program
              </p>
              <p className="text-[#6E7485] text-[12px] mt-0.5">
                Biodiversity and Environment Leadership Trust (BELT)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
