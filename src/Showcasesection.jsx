import { showCase } from "./list"

export default function ShowcaseCarousel() {
  return (
    /* Top-most div: 33dvh height, scrollable, black background */
    <div className="w-[100dvw] max-w-[100dvw] h-[35dvh] md:h-[90dvh] bg-black overflow-x-auto scrollbar-none snap-x snap-mandatory flex items-center px-1 py-2">
      
      {/* Inner Flex Container */}
      <div className="flex flex-nowrap gap-3 w-full h-full items-center">
        {showCase.map((item) => (
          <div
            key={item.id}
            className="
              /* Layout & Sizing */
              flex-none snap-start h-[95%]
              /* Mobile: 1.75 cards visible */
              w-[calc((100%-1rem)/1.75)] 
              /* Desktop: 3.25 cards visible */
              md:w-[calc((100%-3*1rem)/3.25)] 
              
              /* Content Alignment */
              flex flex-col items-center justify-center text-center p-4
              
              /* Theme Colors */
              bg-neutral-900 border border-neutral-800
              
              /* Custom Border Radius: 5% on Top-Left and Top-Right only */
              rounded-t-[5%] rounded-b-none
            "
          >
            {/* Image */}
            <img
              src={item.img}
              alt={item.title}
              className="h-[90%] object-contain mb-3"
            />
            
            {/* White Text Title */}
            <span className="text-white text-xs md:text-sm font-bold tracking-wider uppercase">
              {item.title}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}