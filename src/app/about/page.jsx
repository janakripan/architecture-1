export default function About() {
  return (
    <div className="w-full flex flex-col text-[#3A2E24]">
      
      {/* SECTION 1: Split */}
      <section className="w-full pt-16 md:pt-24 pb-16 md:pb-24 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 relative">
        <div className="absolute inset-0 w-[100vw] left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] bg-[#FDFBF7] -z-10" />
        
        {/* Left Column (Text) */}
        <div className="md:col-span-6 flex flex-col justify-between pt-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl leading-[1.1] font-normal tracking-tight mb-16 md:mb-32">
            A Commitment to<br/>Form and Vision
          </h1>
          
          <div className="flex flex-col gap-6">
            <h2 className="uppercase text-sm tracking-widest font-semibold opacity-80">
              ABOUT YAAL HARTO OBSCURA
            </h2>
            <div className="flex flex-col gap-4 text-sm md:text-base leading-relaxed opacity-90 md:max-w-md">
              <p>With over a decade of experience, I collaborate with the world's leading architects and designers to create powerful photographic records of their work.</p>
              <p>My approach is both technical and intuitive, driven by a deep respect for the architectural process. I see myself as a visual translator, articulating the designer's vision into a language understood by all.</p>
            </div>
          </div>
        </div>

        {/* Right Column (Image) */}
        <div className="md:col-span-6 h-[50vh] md:h-[70vh]">
          <img 
            src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
            alt="Photographer holding a camera"
            className="w-full h-full object-cover block"
          />
        </div>
      </section>

      {/* SECTION 2: Process */}
      <section className="w-full py-24 md:py-40 flex flex-col items-center justify-center text-center relative mt-0">
        <div className="absolute inset-0 w-[100vw] left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] bg-[#EBE5DA] -z-10" />
        
        <h2 className="uppercase text-sm tracking-widest font-semibold opacity-80 mb-8 md:mb-12">
          THE PROCESS
        </h2>
        
        <p className="text-xl md:text-[1.75rem] leading-snug font-normal max-w-4xl px-4 md:px-0">
          Every project begins with a deep dive into the architect's intent. I study the plans, walk the space, and observe the light's journey throughout the day. This immersive preparation ensures that the final images are not just beautiful, but are also an authentic representation of the design's core principles
        </p>
      </section>

      {/* SECTION 3: Trusted By */}
      <section className="w-full pt-24 md:pt-32 pb-0 flex flex-col relative mt-0">
        <div className="absolute inset-0 w-[100vw] left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] bg-[#FDFBF7] -z-10" />

        <div className="w-full mb-12 md:mb-20 px-4 md:px-0">
          <h2 className="uppercase text-[15px] tracking-widest font-semibold opacity-80">
            TRUSTED BY
          </h2>
        </div>

        <div className="w-[100vw] relative left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] flex flex-col">
          {[
            'Valerius Architects',
            'Studio Vermeer',
            'Solstice Developments',
            'Canto Design Group',
            'Aethelred & Partners',
            'The Urbanist Magazine'
          ].map((client, i) => (
            <div 
              key={i} 
              className="w-full border-t border-[#3A2E24] border-opacity-20 py-8 text-[22px] md:text-[26px] font-normal text-center pl-16 md:pl-56"
            >
              {client}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
