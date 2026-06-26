export default function Greet(){
    return(
        <div className="greet w-[100dvw] md:h-[100dvh] flex  flex-col md:flex-row  justify-center items-center md:flex-col" style={{
            paddingTop:"5dvh",gap:'5dvw'
            ,marginBottom:"5dvh",
            overflowY:"hidden"
        }}>
            <img 
                src="https://boojeecafe.com/cdn/shop/files/IMG-20250930-WA0039.jpg?v=1762764014&width=832"
                className="
                    w-[85dvw] 
                    aspect-square
                    object-cover 
                    object-bottom
                    md:w-[55dvw]
                    md:max-w-[700px]
                    md:aspect-square
                    md:object-cover md:object-bottom
                "
                />
                <div className=" flex flex-col justify-center items-start
                    " style={{
                        padding:"2%"
                    }}>
                    <h1 className="font-{ui-monospace} text-3xl ">Come Visit Us</h1>
                    <p className="text-sm" style={{marginTop:"2dvh"}}>Our community is at the heart of what we do. You can learn more about each of our unique cafes all across Mumbai. See cafe hours, explore the menu, and make plans to come see us any day of the week.</p>
                    
                </div>
        </div>
    )
}