import { useContext } from "react";
import { GearContext } from "../contexts/GearContext";

export function useGear(){
    const context = useContext(GearContext)

    if(!context){
        throw new Error('Outside the scope of the Gear Provider')
    }

    return context
}