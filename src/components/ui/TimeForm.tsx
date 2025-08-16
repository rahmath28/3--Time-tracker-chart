import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useState } from "react";

interface Props{
    onAdd: (activity:string, hour:number ) => void;
}

const TimeForm = ({onAdd}:Props) => {

    //  states for to store my values : i got from input

    const [activity, setActivity] = useState("");
    const [hour, setHour] = useState("");


    // submit function
    const handleSubmit = () =>{
        onAdd(activity, Number(hour)); // passing th inputs to Home componets onadd function,
        // which means handle add function to update in the array data state i kept in Home component.

        // after submit empty
        setActivity("");
        setHour("");
    }
    return (
        <div className="space-y-4">
            {/* For input we have : onchange event */}

            {/* This input for : activity */}
            <Input
                value={activity}
                placeholder=" Activity...(learn, code)" 
                onChange={(e) => setActivity(e.target.value)}
            />
            {/* {activity}  : got*/}

            {/* This input for : hours  to get in numbers*/}
            <Input
                type="number"
                value={hour}
                placeholder="Hours"
                onChange={(e) => setHour(e.target.value)}
            />
            {/* {hour} : got */}


            {/* button for : add activity */}
            <Button className="w-full" onClick={handleSubmit}>
                Add Activity
            </Button>
        </div>
    )
}

// affter handle submit got data , i need to display multiple item so , array la multiple bjects ah store panna ,
// loop use panni logic buils panna easy..

export default TimeForm