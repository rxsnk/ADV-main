import React from "react";
import Image from "next/image";

function Contact() {
    return (

        <div className="contacts">

            <p className="text-[50px] text-center mb-10"> LET&apos;S WORK TOGETHER</p>
        
        <div className="lex flex-col place-items-center">
        
        <div className="name"> 
        <p className="text-[30px]"> Name </p>
        <input
        type="text"
        placeholder="Enter your name"
        className="text-[25px] border border-gray-400 rounded-lg p-5 w-120 mb-8"
        />
        </div>
        

        <div className="email"> 
        <p className="text-[30px]"> Email </p>
         <input
        type="text"
        placeholder="Enter your email"
        className="text-[25px] border border-gray-400 rounded-lg p-5 w-120 mb-8"
        />
        </div>


        <div className="msg"> 
        <p className="text-[30px]"> Message </p>
         <textarea
        type="text"
        placeholder="Write a message"
        className="text-[25px] border border-gray-400 rounded-lg p-5 w-120 h-50 text-left resize-none mb-8"
        />
        </div>


        <button className="text-[30px] bg-violet-500 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded flex justify-center">
            Submit
        </button>
        </div>


        </div>
    );
}

export default Contact;