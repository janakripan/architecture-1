export default function Projects() {
  return (
    <div className="w-full flex flex-col relative pt-24 md:pt-32 pb-24 md:pb-32">
      {/* Full Bleed Background */}
      <div className="absolute inset-0 w-[100vw] left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] bg-[#F7F5F0] -z-10" />

      {/* Header */}
      <div className="flex flex-col gap-4 mb-16 md:mb-24 px-4 md:px-0">
        <h1 className="text-4xl md:text-5xl lg:text-6xl leading-[1.1] font-normal tracking-tight text-[#3A2E24]">
          The Portfolio
        </h1>
        <p className="text-sm md:text-base opacity-70 font-medium text-[#3A2E24]">
          A collection of architectural stories told through the lens
        </p>
      </div>

      {/* Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-16 md:gap-y-24">
        
        {/* Item 1: Villa Aurelia */}
        <div className="md:col-span-5 flex flex-col gap-4 px-4 md:px-0">
          <img 
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
            alt="Villa Aurelia"
            className="w-full aspect-[4/3] object-cover"
          />
          <h3 className="uppercase text-xs md:text-sm tracking-widest font-semibold opacity-80 text-[#3A2E24]">
            Villa Aurelia
          </h3>
        </div>

        {/* Item 2: The Meridian */}
        <div className="md:col-span-6 md:col-start-7 flex flex-col gap-4 pt-0 md:pt-16 px-4 md:px-0">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
            alt="The Meridian Corporate Campus"
            className="w-full aspect-[16/11] object-cover"
          />
          <h3 className="uppercase text-xs md:text-sm tracking-widest font-semibold opacity-80 text-[#3A2E24]">
            The Meridian Corporate Campus
          </h3>
        </div>

        {/* Item 3: Lyra Cultural Center */}
        <div className="md:col-span-12 flex flex-col gap-4 mt-8 md:mt-16 px-4 md:px-0">
          <img 
            src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="The Lyra Cultural Center"
            className="w-full h-auto max-h-[85vh] object-cover"
          />
          <h3 className="uppercase text-xs md:text-sm tracking-widest font-semibold opacity-80 text-[#3A2E24]">
            The Lyra Cultural Center
          </h3>
        </div>

      </div>
    </div>
  );
}
