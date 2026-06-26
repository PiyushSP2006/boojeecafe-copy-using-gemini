import { HeaderList } from "./list"

export default function Navbar(){
    return(
    <div className="fixed top-0 left-0 z-50 w-[100dvw] h-[10dvh] bg-[#000000] ">
        <nav className="navbar
                        
                        w-[100%] h-[100%]
                        flex
                        flex-row
                        justify-between
                        items-center">
            {HeaderList.map(item=>{
                return(
                    <a href={item.link} className={`basis-${item.basis}`} key={item.id}>{item.title}</a>
                )
            })}
        </nav>
    </div>)
}

