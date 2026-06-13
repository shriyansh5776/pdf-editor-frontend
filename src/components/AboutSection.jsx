import { ArrowBigDown } from "lucide-react";
import React from "react";

const AboutSection = () => {
  return (
    <div className="bg-black text-white h-screen">
      <div className="flex flex-col   justify-center items-center   gap-8 ">
        <div className="text-2xl flex flex-col gap-10 border-2 border-violet-700 border-dashed p-40 m-10 rounded-3xl    text-center md:text-4xl mt-12">
          <p>
            All Your PDF Tools in One Place Merge, Split, Compress, Protect and
            Convert PDFs for Free.
          </p>
          <button className="bg-white hover:cursor-pointer  p-3 text-black font-bold md:text-2xl md:p-1 ">
            Upload Your PDF{" "}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;
