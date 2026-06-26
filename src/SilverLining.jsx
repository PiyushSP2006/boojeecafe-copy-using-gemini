export default function SilverLining(){
    return(
        <div className="greet w-[100dvw] md:h-[65dvh] flex  flex-col md:flex-row  justify-center items-center md:flex-col" style={{
            gap:'5dvw'
            ,marginBottom:"2dvh",
            overflowY:"hidden"
        }}>
            <img 
                src="assets\a1fb87a4-937f-451a-8631-1a1cb9211d2b.webp"
                className="
                    w-[75dvw] 
                    aspect-square
                    object-cover 
                    object-bottom
                    md:w-[35dvw]
                    md:max-w-[500px]
                    md:aspect-square
                    md:object-cover md:object-bottom
                "
                />
                <div className=" flex flex-col justify-center items-start
                    " style={{
                        padding:"2%"
                    }}>
                    <h1 className="font-{ui-monospace} text-3xl ">Silver Lining</h1>
                    <p className="text-sm font-{ui-monospace}" style={{marginTop:"2dvh"}}>A crisp green apple note, cherry’s gentle bloom, agave’s smooth finish.</p>
                    
                </div>
        </div>
    )
}