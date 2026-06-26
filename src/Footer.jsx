// // import { loadConfigFromFile } from "vite"

// // create a footer section:-
// // details:
// // in movile:-
// // 1. it should have 3 divs 
// // 1 for logo
// // 2nd forqucik links {having gallery refund policy terms of service privacy policy contact info}
// // 3rd for contact us :monday to friday
// // 9 am to 7 pm ist 

// // 2. the the divs should be in a colummn in mobile device and row wise inside desktops
// //  and they should be3 columns for each div on desktop
// // 3. they are followed by a line very thin line, grey in colour 

// // execution:-
// // 1.write using the codes for react +tailwind 
// // 2. backgound hould be black
// // 3. font should have sf mono as primary
// // 4. font colour should have white as color 
// // 5. the footer has width of 100vwd and heigh of 66dvh in mobile an 75dvh in desktop
// import React from 'react';

// export default function Footer() {
//   return (
//     <footer 
//       className="
//         /* Dimensions & Background */
//         w-[100vw] h-[66dvh] md:h-[75dvh] bg-black text-white
//         /* Typography: SF Mono with Monospace fallback */
//         font-['SF_Mono',_ui-monospace,_monospace]
//         /* Layout */
//         flex flex-col justify-between p-6 md:p-12 box-border
//       "
//     >
//       {/* Top Section: Grid system managing Mobile (Column) vs Desktop (Row) */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 items-start pt-4">
        
//         {/* Div 1: Logo */}
//         <div className="flex flex-col">
//           <span className="text-xl md:text-2xl font-bold tracking-wider">
//             LOGO
//           </span>
//         </div>

//         {/* Div 2: Quick Links */}
//         <div className="flex flex-col gap-2">
//           <h4 className="text-xs text-neutral-400 uppercase tracking-widest font-semibold mb-1">
//             Quick Links
//           </h4>
//           <ul className="space-y-1.5 text-sm">
//             <li><a href="#gallery" className="hover:text-neutral-300 transition-colors">Gallery</a></li>
//             <li><a href="#refund" className="hover:text-neutral-300 transition-colors">Refund Policy</a></li>
//             <li><a href="#terms" className="hover:text-neutral-300 transition-colors">Terms of Service</a></li>
//             <li><a href="#privacy" className="hover:text-neutral-300 transition-colors">Privacy Policy</a></li>
//             <li><a href="#contact" className="hover:text-neutral-300 transition-colors">Contact Info</a></li>
//           </ul>
//         </div>

//         {/* Div 3: Contact Us / Timings */}
//         <div className="flex flex-col gap-2 text-sm">
//           <h4 className="text-xs text-neutral-400 uppercase tracking-widest font-semibold mb-1">
//             Contact Us
//           </h4>
//           <p className="text-neutral-200">Monday to Friday</p>
//           <p className="text-neutral-200">9 AM to 7 PM IST</p>
//         </div>

//       </div>

//       {/* Bottom Section: Thin grey divider line followed by copyright wrapper */}
//       <div className="w-full mt-auto">
//         {/* Very thin grey line */}
//         <hr className="border-t-[0.5px] border-neutral-800 w-full mb-4" />
        
//         <div className="flex justify-between items-center text-[10px] md:text-xs text-neutral-500 pb-2">
//           <span>&copy; {new Date().getFullYear()} Your Brand. All rights reserved.</span>
//         </div>
//       </div>
//     </footer>
//   );
// }
import React from 'react';

export default function Footer() {
  return (
    <footer 
      className="
        /* Dimensions & Background */
        w-[100vw] h-[66dvh] md:h-[75dvh] bg-black text-white
        /* Typography: SF Mono with Monospace fallback */
        font-['SF_Mono',_ui-monospace,_monospace]
        /* Layout: Top-to-bottom stack for main content and bottom line */
        flex flex-col justify-between p-6 md:p-12 box-border
      "
    >
      {/* Top Section: 
        Mobile -> flex-col (Vertical line stack)
        Desktop -> md:flex-row md:justify-between (Straight horizontal line)
      */}
      <div className="flex flex-col md:flex-row md:justify-between items-center gap-8 md:gap-4 pt-4 w-full h-[75%]">
        
        {/* Div 1: Logo (Takes up 1/3 width on desktop for equal distribution) */}
        <div className="flex flex-col md:w-1/3">
          <span className="text-xl md:text-2xl font-bold tracking-wider">
            LOGO
          </span>
        </div>

        {/* Div 2: Quick Links (Takes up 1/3 width on desktop) */}
        <div className="flex flex-col gap-2 md:w-1/3">
          <h4 className="text-xs text-neutral-400 uppercase tracking-widest font-semibold mb-1">
            Quick Links
          </h4>
          <ul className="space-y-1.5 text-sm">
            <li><a href="#gallery" className="hover:text-neutral-300 transition-colors">Gallery</a></li>
            <li><a href="#refund" className="hover:text-neutral-300 transition-colors">Refund Policy</a></li>
            <li><a href="#terms" className="hover:text-neutral-300 transition-colors">Terms of Service</a></li>
            <li><a href="#privacy" className="hover:text-neutral-300 transition-colors">Privacy Policy</a></li>
            <li><a href="#contact" className="hover:text-neutral-300 transition-colors">Contact Info</a></li>
          </ul>
        </div>

        {/* Div 3: Contact Us / Timings (Takes up 1/3 width on desktop) */}
        <div className="flex flex-col gap-2 text-sm md:w-1/3">
          <h4 className="text-xs text-neutral-400 uppercase tracking-widest font-semibold mb-1">
            Contact Us
          </h4>
          <p className="text-neutral-200">Monday to Friday</p>
          <p className="text-neutral-200">9 AM to 7 PM IST</p>
        </div>

      </div>

      {/* Bottom Section: Thin grey line with metadata */}
      <div className="w-full mt-auto">
        {/* Very thin grey line */}
        <hr className="border-t-[0.5px] border-neutral-800 w-full mb-4" />
        
        <div className="flex justify-between items-center text-[10px] md:text-xs text-neutral-500 pb-2">
          <span>&copy; {new Date().getFullYear()} Your Brand. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}