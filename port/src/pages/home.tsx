
import {  useState } from "react";
import {  useNavigate } from "react-router";
import {  toast } from "react-toastify";
import axios from "axios";
import Apt from "../service/api";
export function Home() {
    const navigate=useNavigate()
     const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState("");
  
const handle = async () => {
  if (!name || !email || !feedback) {
    toast.error("All fields are required!");
    return;
  }

  try {
    await axios.post(`${Apt}/api/enter`, {
      name,
      email,
      message: feedback,
    });

    toast.success("Feedback submitted successfully!");
    navigate("/thank");
  } catch (error) {
    toast.error("Error submitting feedback!");
    console.error(error);
  }
};


  return (
    <>
      <div className="mx-auto my-10 bg-white max-w-3xl p-8 border-t-8 border-t-purple-800 rounded-lg shadow-lg">
      <div className="text-center space-y-2">
        <p className="text-xl font-semibold">We value your feedback</p>
        <p className="text-lg text-gray-700">Help us improve by sharing your experience</p>
      </div>
   
    </div>
       <div className=" mx-auto  bg-white max-w-3xl  rounded-2xl shadow-lg h-[150px]">
           <div className="flex ">
            <form action="">
                <div className="my-5">
                    <label htmlFor="" className="text-xl font-semibold">Your Name</label> <br />
                     <input
                     onChange={(e)=>setName(e.target.value)}
                     value={name}
  type="text"
  name="firstName"
  placeholder="Name"
  className="ml-10 mt-3 border-b-2 border-black/15 outline-none focus:border-purple-600"
/>

                </div>
               
            </form>
           </div>
       </div>
         <div className=" mx-auto  mt-6 bg-white max-w-3xl  rounded-2xl shadow-lg h-[150px]">
           <div className="flex ">
            <form action="">
                <div className="my-5">
                    <label htmlFor="" className="text-xl font-semibold">email</label> <br />
                     <input
                     onChange={(e)=>setEmail(e.target.value)}
                     value={email}
  type="email"
  name="email"
  placeholder="email"
  className="ml-10 mt-3 border-b-2 border-black/15 outline-none focus:border-purple-600"
/>

                </div>
               
            </form>
           </div>
           </div>
            <div className=" mx-auto  mt-6 bg-white max-w-3xl  rounded-2xl shadow-lg h-[400px]">
           <div className="flex ">
            <form action="">
                <div className="my-5">
                    <label className="font-bold"  htmlFor="">Feed back</label> <br />
                   <textarea onChange={(e)=>setFeedback(e.target.value)} value={feedback} className="mt-5 ml-5 w-[700px] h-[300px] border-y-2 border-black/15 outline-none focus:border-t-purple-600" name="feed back" id="" placeholder="feed back"></textarea>

                </div>
               
            </form>
           </div>
           </div>
        <div className="flex items-center p-6 mx-auto mt-6 bg-white max-w-3xl rounded-2xl shadow-lg h-20">
  <input
    type="checkbox"
    id="contactPermission"
    name="contactPermission"
    className="h-5 w-5 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
  />
  <label htmlFor="contactPermission" className="ml-3 text-gray-700 font-medium">
    Send a copy of the feed back
  </label>
</div>
<div  className="">
    <button className="ml-[560px] mt-4 p-2 px-7  rounded-2xl bg-purple-700 text-white cursor-pointer" onClick={()=>handle()}>submit</button>
</div>
    </>
  
  );
}
