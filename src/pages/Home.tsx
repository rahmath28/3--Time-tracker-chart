import TimeForm from "@/components/ui/TimeForm"
import { useState } from "react"
import { Pie } from "react-chartjs-2";
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from "chart.js";

//   ArcElement : small animation maari varum like display pannum pthu circle.
//   Tooltip : tooltip 
// Legend : legend na enna enna activities drathu like colour oda mela display agum..

// first i  have to register what i use
ChartJS.register(ArcElement, Tooltip, Legend);

const Home = () => {

    // this sstate for to get each item of activity and hours to store as array..
    // na store pandratha oru object ah store pandrom in a array
    const [data, setData] = useState<{ activity: string, hour: number }[]>([]);
    // useState<{activity:string, hour:number}[]>([]); >>  hour:number}[]>([]) : use state la irukka array , initial ah empty array dratha indicate pabdrathukku , 
    //  useState<{activity:string, hour:number}[]>([]); >>object la  type mention panna aprm irukka [] : athu array ne represent pannnuthu..


    // on add function , need to get submitted activity and hour here , so creating a function to get it here ,
    // can get by props.
    const handleAdd = (activity: string, hour: number) => { // parameter la get pandrathu with type
        // console.log(activity, hour); // consoling the value i got.

        // ***  im goint to display the activities in pie chart format , for that i need all the prev activities and new activities..
        // LOGIC : so use the SPREAD OPERATOR : to get the prev and new activities..
        setData((prev) => [...prev, { activity, hour }])
        // console.log(data); // got the prev
    }

    // finally got data , next to display that in the pie chart...
    // for pie representation : 

    const pieData = {
        labels: data.map((d) => d.activity),// labels na namma activities ah display panna porom , so lopped each  activity..
        // next datasets : like tooltip la display panna poathu..
        datasets: [ // array , each objects
            {
                label: "Hours", // ithu hour dra label display panna
                data: data.map((d) => d.hour), // each hour time as data 
                // next color for each data set pannanum , just here set five colors
                backgroundColor: [
                    "rgba(255, 99, 132, 0.8)",   // Red
                    "rgba(54, 162, 235, 0.8)",   // Blue
                    "rgba(255, 206, 86, 0.8)",   // Yellow
                    "rgba(75, 192, 192, 0.8)",   // Teal
                    "rgba(153, 102, 255, 0.8)",  // Purple
                    "rgba(255, 159, 64, 0.8)",   // Orange
                    "rgba(199, 199, 199, 0.8)",  // Grey
                    "rgba(255, 99, 255, 0.8)"    // Pink
                ],
                // finaly borderwidth
                borderWidth: 1,
            }
        ]

    } // finally data va loop panni display panna labels and datasets la set pannaiyach ,
    //  next pie la  itha pass panna over, pie chart have data prop , athula itha pass pannanum.. 

    return (
        <div className="max-w-md mx-auto p-6 mt-10 rounded bg-white shadow-sm space-y-4">
            <h1 className="text-2xl font-bold text-gray-500">Time Chart</h1>

            {/* called form component */}
            <TimeForm onAdd={handleAdd} />
            {/* now i can destructure it in form */}

            {/* finally pie representation */}
           {data.length > 0 && <Pie data={pieData} />}
            
        </div>
    )
}

export default Home