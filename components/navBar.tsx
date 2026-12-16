import Image from "next/image";
import Link from "next/link";
import { Switch } from "./switch";

export const NavBar = ({ mode, setMode }: { mode?: "list" | "flow", setMode?: (b: "list" | "flow") => void }) => {

    return <nav className=' bg-white w-full px-2 md:px-10 shadow flex flex-row items-center justify-between'>
        <Link className='cursor-pointer' href={'/'}><Image src={'/logo.png'} alt='Pecsday Logo' width={100} height={100} /></Link>
        {(mode != undefined && setMode != undefined) && <Switch isOn={mode == 'list'} name='List mode' setIsOn={(b) => setMode(b ? 'list' : 'flow')} />}
    </nav>

}
