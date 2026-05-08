import { useState } from "react";
import { useEffect } from "react";
import Joe from "../assets/joe.jpg";

function Owner() {
  return (
    <div className="items-center align-middle flex flex-col mb-8">
      <h1 className="font-bold text-4xl p-4">10 Jolyne Starchaser - JSD12</h1>
      <img src={Joe} className="w-60 h-60 rounded-full object-cover p-4"></img>
      <h3 className="font-bold p-4">Short Biography:</h3>
      <p className="">
        Hello I'm Joe Jolyne Starchaser I'm a part of phantom thieves of heart
        someone say I'm evil by day demon by night I bet it's real tho
      </p>
    </div>
  );
}

export default Owner;
