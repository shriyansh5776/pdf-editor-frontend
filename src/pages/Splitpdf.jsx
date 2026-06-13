import React, { useState } from "react";

const Splitpdf = () => {
  
  const [selectedFile, setSelectedFile] = useState(null);
  const [splitFiles, setSplitFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const handleSplit = async ()=>{
    try{
      setLoading(true);
      const formData = new FormData();
      formData.append("pdf",selectedFile);
      const response = await fetch("http://localhost:5000/pdf/split_pdf",{
        method : "POST",
        body:formData,
      })
      const data = await response.json();
      
      console.log(data);
      console.log(data.files);
      setSplitFiles(data.files);
      setLoading(false)
      
    }catch(error){
      console.log("ERROR : ",error);
      setLoading(false)
      
    }
  }
  const handleDownload = async (fileName)=>{
    try{
      const response =  window.open(`http://localhost:5000/pdf/download/${fileName}`,"_blank")
    }catch(error){
      console.log("Error : " , error);
      
    }
  }
  return (
    <div className="bg-black w-screen h-auto flex justify-center items-center  text-white">
      <div className="flex flex-col gap-4">
        <p>Upload Your PDF</p>

        <input
          type="file"
          accept=".pdf"
          className="bg-white text-black"
          onChange={(e) => {
            setSelectedFile(e.target.files[0]);
          }}
        />
        {selectedFile ? (
          <p>Selected file : {selectedFile.name}</p>
        ) : (
          <p>No file selected</p>
        )}
        {splitFiles.length>0 && (
          <div className="text-white">
            <h3>Split Files</h3>

            {splitFiles.map((file)=>(
              <div className="flex gap-10 py-5 justify-center items-center" key={file}>
                <p >{file}</p>
                <button className="hover:cursor-pointer bg-white text-black p-3 rounded-2xl hover:bg-violet-600" onClick={()=>{handleDownload(file)}}>Download</button>
              </div>
              
            ))}
          </div>
        )}
        {selectedFile && (
          <button className="bg-white text-black py-2 rounded-2xl hover:bg-violet-700" onClick={handleSplit} >
            {loading ? "Splitting..." : "Split PDF"}
          </button>
        )}
      </div>
    </div>
  );
};

export default Splitpdf;
