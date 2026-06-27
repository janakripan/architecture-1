import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION */}
      <section className="w-full grid grid-cols-1 md:grid-cols-12 h-[100vh]">
        {/* Left Section (3/12 width) */}
        <div className="md:col-span-3 w-full h-full px-4 pt-8 pb-12 flex flex-col justify-start">
          <div className="w-[70%] h-[70%] flex flex-col">
            <img
              src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
              alt="Modern facade"
              className="w-full flex-1 min-h-0 object-cover mb-4"
            />
            <Link
              href="/projects"
              className="w-full shrink-0 bg-[#3A2E24] text-[#EBE5DA] py-3 block text-center transition-opacity hover:opacity-90 tracking-wide text-sm font-medium"
            >
              Explore Projects
            </Link>
          </div>
        </div>

        {/* Center Section (6/12 width) */}
        <div className="md:col-span-6 w-full h-full px-8 lg:px-16 pt-8 pb-4">
          <div className="w-full h-full overflow-hidden rounded-sm">
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
              alt="Architectural structure"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        {/* Right Section (3/12 width) */}
        <div className="md:col-span-3 w-full h-full px-4 pt-8 pb-12 flex flex-col items-end">
          <p className="text-sm md:text-base leading-tight tracking-widest uppercase text-foreground text-left">
            The art of <br />
            architectural space
          </p>
        </div>
      </section>

      {/* SELECTED WORKS SECTION */}
      <section className="w-full py-12 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-16 md:gap-y-24 relative mt-8">
        <div className="absolute inset-0 w-[100vw] left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] bg-[#F7F5F0] -z-10" />

        {/* Header Container */}
        <div className="md:col-span-12 px-4 md:px-0">
          <h2 className="text-3xl md:text-4xl lg:text-[3.5rem] leading-[1.1] text-foreground font-normal tracking-tight">
            Where Structure
            <br />
            Meets Soul
          </h2>
        </div>

        {/* Project 1 Container */}
        <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-12 gap-x-8 mt-4 md:mt-12">
          <div className="md:col-span-5 flex flex-col items-start justify-end px-4 md:px-0">
            <div className="uppercase text-xs md:text-sm tracking-widest font-medium opacity-70 mb-8 md:mb-12">
              Selected Works
            </div>
          </div>

          <div className="md:col-span-7 flex flex-col gap-12 md:col-start-6 lg:col-start-7 px-4 md:px-0">
            <p className="text-lg md:text-[1.35rem] leading-relaxed text-foreground max-w-2xl">
              I capture more than buildings; I document visions. My lens
              explores the interplay of light, shadow, and material, translating
              architectural intent into enduring visual narratives. Each frame
              is a deliberate study of form and function
            </p>

            <div className="flex flex-col gap-4">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                alt="The Monochrome Study"
                className="w-full aspect-[16/10] object-cover"
              />
              <div className="flex justify-between items-center text-sm md:text-base border-b border-transparent pb-1">
                <span className="font-medium">The Monochrome Study</span>
                <Link
                  href="/projects"
                  className="flex items-center gap-2 hover:opacity-70 transition-opacity"
                >
                  View Project <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ROW 2 Container */}
        <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-16 mt-8 md:mt-12">
          <div className="md:col-span-3 flex flex-col gap-4 px-4 md:px-0">
            <img
              src="https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
              alt="Vespera Tower"
              className="w-full aspect-[4/5] object-cover"
            />
            <div className="flex justify-between items-center text-sm md:text-base">
              <span className="font-medium">Vespera Tower</span>
              <Link
                href="/projects"
                className="flex items-center gap-1 hover:opacity-70 transition-opacity"
              >
                View Project <span>→</span>
              </Link>
            </div>
          </div>

          <div className="md:col-span-5 md:col-start-5 flex flex-col items-start justify-start gap-8 md:mt-32 px-4 md:px-0 lg:pl-8">
            <p className="text-xl md:text-2xl leading-snug text-foreground">
              A glimpse into recent commissions, from towering public
              institutions to intimate residential sanctuaries
            </p>
            <Link
              href="/projects"
              className="bg-[#3A2E24] text-[#EBE5DA] py-3 px-10 text-sm tracking-wide hover:opacity-90 transition-opacity font-medium"
            >
              Explore more
            </Link>
          </div>
        </div>

        {/* ROW 3 Container (Project 3) */}
        <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-12 gap-x-8 mt-16 md:mt-24">
          <div className="md:col-span-4 md:col-start-9 flex flex-col gap-4 px-4 md:px-0">
            <img
              src="https://images.unsplash.com/photo-1600607688066-890987f18a86?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Valerius Pavilion"
              className="w-full aspect-[16/11] object-cover"
            />
            <div className="flex justify-between items-center text-sm md:text-base">
              <span className="font-medium">Valerius Pavilion</span>
              <Link
                href="/projects"
                className="flex items-center gap-1 hover:opacity-70 transition-opacity"
              >
                View Project <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* LANGUAGE OF LINES SECTION */}
      <section className="w-full pt-12 md:pt-16 pb-0 grid grid-cols-1 md:grid-cols-12 relative mt-0">
        {/* Full bleed dark background */}
        <div className="absolute inset-0 w-[100vw] left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] bg-[#3A2E24] -z-10" />

        {/* ROW 1: Text */}
        <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-12 gap-x-8 text-[#EBE5DA] mb-12 md:mb-16">
          <div className="md:col-span-7 flex flex-col items-start px-4 md:px-0">
            <h2 className="text-3xl md:text-4xl lg:text-[3.5rem] leading-[1.1] font-normal tracking-tight">
              A Language of Lines
              <br />
              and Light
            </h2>
          </div>

          <div className="md:col-span-4 md:col-start-9 flex flex-col items-start px-4 md:px-0 mt-8 md:mt-4">
            <p className="text-sm md:text-base leading-relaxed font-medium">
              My practice is rooted in a minimalist aesthetic, believing that
              clarity and precision reveal the true character of a space. By
              stripping away the noise, we arrive at the architectural truth
            </p>
          </div>
        </div>

        {/* ROW 2: Full Bleed Image */}
        <div className="md:col-span-12">
          <div className="relative w-[100vw] left-[50%] right-[50%] -ml-[50vw] -mr-[50vw]">
            <img
              src="https://images.unsplash.com/photo-1510798831971-661eb04b3739?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
              alt="Illuminated cabins in a forest"
              className="w-full h-auto max-h-[85vh] object-cover block"
            />
          </div>
        </div>
      </section>

      {/* IN THEIR WORDS SECTION */}
      <section className="w-full h-[100vh] pt-8 md:pt-12 pb-8 flex flex-col justify-start relative">
        <div className="absolute inset-0 w-screen left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] bg-[#EBE5DA] -z-10" />

        {/* Header Row */}
        <div className="w-full px-4 md:px-0 mb-8 md:mb-12 shrink-0">
          <div className="uppercase text-sm md:text-base tracking-widest font-semibold text-[#3A2E24]">
            In Their Words
          </div>
        </div>

        {/* Testimonials Container */}
        <div className="w-full flex-1 grid grid-cols-1 md:grid-cols-12 gap-x-8 min-h-0">
          
          {/* Testimonial 1 */}
          <div className="md:col-span-3 flex flex-col h-full gap-6 px-4 md:px-0">
            <img 
              src="https://images.unsplash.com/photo-1449844908441-8829872d2607?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
              alt="Elio Valerius"
              className="w-full flex-1 min-h-0 object-cover"
            />
            <div className="flex flex-col gap-4 text-[#3A2E24] shrink-0">
              <h3 className="uppercase text-xs md:text-sm tracking-widest font-medium">
                Elio Valerius, Valerius<br/>Architects
              </h3>
              <p className="text-sm md:text-base leading-relaxed opacity-80">
                "Yaal's work is transformative. The photographs didn't just document our building; they elevated its story."
              </p>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="md:col-span-3 md:col-start-7 flex flex-col h-full gap-6 px-4 md:px-0">
            <img 
              src="https://images.unsplash.com/photo-1600607688066-890987f18a86?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
              alt="Noa Vermeer"
              className="w-full flex-1 min-h-0 object-cover"
            />
            <div className="flex flex-col gap-4 text-[#3A2E24] shrink-0">
              <h3 className="uppercase text-xs md:text-sm tracking-widest font-medium">
                Noa Vermeer, Studio<br/>Vermeer
              </h3>
              <p className="text-sm md:text-base leading-relaxed opacity-80">
                "The level of detail and understanding of form is unparalleled. Working with Yaal was a seamless and inspiring process."
              </p>
            </div>
          </div>

          {/* Testimonial 3 */}
          <div className="md:col-span-3 md:col-start-10 flex flex-col h-full gap-6 px-4 md:px-0">
            <img 
              src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
              alt="Iona Dubois"
              className="w-full flex-1 min-h-0 object-cover"
            />
            <div className="flex flex-col gap-4 text-[#3A2E24] shrink-0">
              <h3 className="uppercase text-xs md:text-sm tracking-widest font-medium">
                Iona Dubois, Solstice Jade<br/>Developments
              </h3>
              <p className="text-sm md:text-base leading-relaxed opacity-80">
                "The images are not just photos, they are art. They have become the cornerstone of our marketing for the 'Vespera Tower'."
              </p>
            </div>
          </div>
          
        </div>
      </section>
    </div>
  );
}
