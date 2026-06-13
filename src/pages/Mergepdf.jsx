import React, { useState } from "react";

const Mergepdf = () => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [mergedFile, setMergedFile] = useState(null);
  const [Loading, setLoading] = useState(false);
  const handleMerge = async () => {
    try {
      setLoading(true);
      const formData = new FormData();
      for (const file of selectedFiles) {
        formData.append("pdf", file);
      }
      const response = await fetch("http://localhost:5000/pdf/merge_pdf", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      setMergedFile(data.fileName);
      setLoading(false);
      console.log(data);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };
  const handleDownload = (fileName) => {
    window.open(`http://localhost:5000/pdf/download/${fileName}`, "_blank");
  };
  return (
    <div className="bg-black h-screen  text-white flex justify-center items-center ">
      <div>
        <p>Merge Your PDF Files</p>
        <input
          type="file"
          multiple
          accept=".pdf"
          onChange={(e) => {
            console.log(e.target.files);
            console.log(e.target.files.length);

            setSelectedFiles([...e.target.files]);
            setMergedFile(null);
          }}
        />
        {selectedFiles.length > 0 && (
          <div>
            <p>Selected Files:</p>

            {selectedFiles.map((file) => (
              <p key={file.name}>{file.name}</p>
            ))}
          </div>
        )}
        <button
          disabled={selectedFiles.length < 2 || Loading}
          className="bg-white text-black p-2 rounded-2xl hover:bg-violet-600 disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={handleMerge}
        >
          {Loading ? "Merging..." : "Merge"}
        </button>
        {mergedFile && (
          <div>
            <p>{mergedFile}</p>

            <button
              className="bg-white text-black rounded-2xl p-3"
              onClick={() => handleDownload(mergedFile)}
            >
              Download Merged PDF
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Mergepdf;
