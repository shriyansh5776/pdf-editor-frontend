import React, { useState } from "react";

const Compresspdf = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [compressedFile, setCompressedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const handleCompress = async () => {
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("pdf", selectedFile);
      const response = await fetch("http://localhost:5000/pdf/compress_pdf", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      console.log(data);
      setCompressedFile(data.fileName);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  };
  const handleDownload = (fileName) => {
    window.open(`http://localhost:5000/pdf/download/${fileName}`, "_blank");
  };
  return (
    <div className="h-screen bg-black text-white flex items-center justify-center">
      <div className="">
        <input
          type="file"
          accept=".pdf"
          onChange={(e) => {
            setSelectedFile(e.target.files[0]);
            setCompressedFile(null);
          }}
        />
        <p>Selected File : </p>
        <button
          disabled={!selectedFile || loading}
          className="bg-white text-black p-2 rounded-2xl hover:bg-violet-500 disabled:opacity-50"
          onClick={handleCompress}
        >
          {loading ? "Compressing..." : "Compress"}
        </button>
        {selectedFile && <p>{selectedFile.name}</p>}
        {compressedFile && (
          <div>
            <p>Compressed file: {compressedFile}</p>

            <button
              className="bg-white text-black p-2 rounded-2xl hover:bg-violet-500"
              onClick={() => handleDownload(compressedFile)}
            >
              Download Compressed PDF
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Compresspdf;
