import React, { useState, useRef } from 'react';
import { Upload, FileImage, Printer, RefreshCw, Layers } from 'lucide-react';
import ImageCropper from './ImageCropper';

function App() {
  const [frontImageOrig, setFrontImageOrig] = useState(null);
  const [backImageOrig, setBackImageOrig] = useState(null);
  
  const [frontImageCropped, setFrontImageCropped] = useState(null);
  const [backImageCropped, setBackImageCropped] = useState(null);

  const [copies, setCopies] = useState(1);
  const [printMode, setPrintMode] = useState('a4-same-page'); // 'id-printer', 'a4-same-page', 'a4-duplex'

  const handleImageUpload = (e, side) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (side === 'front') setFrontImageOrig(reader.result);
        if (side === 'back') setBackImageOrig(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const resetAll = () => {
    setFrontImageOrig(null);
    setBackImageOrig(null);
    setFrontImageCropped(null);
    setBackImageCropped(null);
    setCopies(1);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4 print:py-0 print:px-0">
      
      {/* --- UI SECTION (Hidden on print) --- */}
      <div className="w-full max-w-4xl bg-white rounded-xl shadow-xl p-8 mb-8 no-print">
        <header className="mb-8 border-b pb-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
              <Layers className="text-blue-600" />
              Smart CNIC Printout
            </h1>
            <p className="text-sm font-semibold text-blue-700 mt-1 mb-2 bg-blue-50 py-1 px-3 rounded-full inline-block">
              App Designed for Office of Additional Commissioner Coordination Dr. Saif Ullah Bhatti Sahab
            </p>
            <p className="text-gray-500 mt-1">Automatically trim, fix size, and print front/back optimally.</p>
          </div>
          <button 
            onClick={resetAll}
            className="flex items-center gap-2 text-gray-500 hover:text-red-500 transition"
          >
            <RefreshCw size={18} /> Reset
          </button>
        </header>

        {/* Upload & Crop Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          
          {/* Front Image */}
          <div className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-gray-700">1. Front Side</h2>
            {!frontImageOrig ? (
              <label className="border-2 border-dashed border-gray-300 rounded-xl p-10 flex flex-col items-center justify-center cursor-pointer hover:bg-blue-50 transition">
                <Upload size={32} className="text-blue-500 mb-3" />
                <span className="text-gray-600 font-medium">Upload Front Image</span>
                <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, 'front')} />
              </label>
            ) : !frontImageCropped ? (
              <ImageCropper 
                imageSrc={frontImageOrig} 
                label="Crop Front Side"
                onCropComplete={(img) => setFrontImageCropped(img)} 
              />
            ) : (
              <div className="relative border p-2 rounded-lg bg-gray-50">
                <img src={frontImageCropped} alt="Front Cropped" className="w-full h-auto rounded-md shadow-sm" />
                <button 
                  onClick={() => { setFrontImageCropped(null); setFrontImageOrig(null); }}
                  className="absolute top-4 right-4 bg-red-500 text-white p-2 rounded-full shadow hover:bg-red-600"
                >
                  <RefreshCw size={16} />
                </button>
              </div>
            )}
          </div>

          {/* Back Image */}
          <div className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-gray-700">2. Back Side</h2>
            {!backImageOrig ? (
              <label className="border-2 border-dashed border-gray-300 rounded-xl p-10 flex flex-col items-center justify-center cursor-pointer hover:bg-blue-50 transition">
                <Upload size={32} className="text-blue-500 mb-3" />
                <span className="text-gray-600 font-medium">Upload Back Image</span>
                <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, 'back')} />
              </label>
            ) : !backImageCropped ? (
              <ImageCropper 
                imageSrc={backImageOrig} 
                label="Crop Back Side"
                onCropComplete={(img) => setBackImageCropped(img)} 
              />
            ) : (
              <div className="relative border p-2 rounded-lg bg-gray-50">
                <img src={backImageCropped} alt="Back Cropped" className="w-full h-auto rounded-md shadow-sm" />
                <button 
                  onClick={() => { setBackImageCropped(null); setBackImageOrig(null); }}
                  className="absolute top-4 right-4 bg-red-500 text-white p-2 rounded-full shadow hover:bg-red-600"
                >
                  <RefreshCw size={16} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Print Settings */}
        {frontImageCropped && backImageCropped && (
          <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 flex flex-col md:flex-row gap-6 mt-8">
            <div className="flex-1">
              <label className="block text-gray-700 font-semibold mb-2">Number of Copies</label>
              <input 
                type="number" 
                min="1" 
                max="50" 
                value={copies} 
                onChange={(e) => setCopies(parseInt(e.target.value) || 1)}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div className="flex-1">
              <label className="block text-gray-700 font-semibold mb-2">Print Layout Format</label>
              <select 
                value={printMode} 
                onChange={(e) => setPrintMode(e.target.value)}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="a4-same-page">Foldable (Front & Back on same side)</option>
                <option value="a4-duplex">Duplex Aligned (A4 Double-sided print)</option>
                <option value="id-printer">ID Card Printer (2 Separate Pages)</option>
              </select>
            </div>
            <div className="flex items-end">
              <button 
                onClick={handlePrint}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-blue-700 transition flex items-center gap-2 shadow-lg w-full justify-center"
              >
                <Printer size={20} /> Print Now
              </button>
            </div>
          </div>
        )}
      </div>

      {/* --- PRINT ONLY SECTION --- */}
      {frontImageCropped && backImageCropped && (
        <div className="hidden print:block w-full bg-white">
          <PrintLayout 
            frontImg={frontImageCropped} 
            backImg={backImageCropped} 
            copies={copies} 
            mode={printMode} 
          />
        </div>
      )}
    </div>
  );
}

// Subcomponent to handle the different printing layouts
function PrintLayout({ frontImg, backImg, copies, mode }) {
  const cards = Array.from({ length: copies });

  // Standard CR80 Card Dimensions: 3.375" × 2.125" (approx 85.6mm x 53.98mm)
  // Let's use precise dimensions in inches for printing.
  const cardStyle = {
    width: '3.375in',
    height: '2.125in',
    objectFit: 'cover',
    borderRadius: '0.125in',
    boxShadow: '0 0 0 1px #ddd' // faint border
  };

  if (mode === 'id-printer') {
    // For ID Card printers, you just want Page 1 Front, Page 2 Back
    // For 2 copies: P1 F, P2 B, P3 F, P4 B
    return (
      <div className="flex flex-col gap-0 items-start justify-start">
        {cards.map((_, i) => (
          <React.Fragment key={i}>
            <div style={{ pageBreakAfter: 'always', width: '3.375in', height: '2.125in' }}>
              <img src={frontImg} alt="Front" style={cardStyle} />
            </div>
            <div style={{ pageBreakAfter: 'always', width: '3.375in', height: '2.125in' }}>
              <img src={backImg} alt="Back" style={cardStyle} />
            </div>
          </React.Fragment>
        ))}
      </div>
    );
  }

  if (mode === 'a4-same-page') {
    // Simple top-bottom layout for standard photocopy style printing
    return (
      <div className="flex flex-col gap-8 p-8" style={{ width: '8.27in' }}>
        {cards.map((_, i) => (
          <div key={i} className="flex gap-4 border border-dashed border-gray-300 p-4 w-fit items-center">
            <div>
              <p className="text-xs text-gray-400 mb-1">Front</p>
              <img src={frontImg} alt="Front" style={cardStyle} />
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Back</p>
              <img src={backImg} alt="Back" style={cardStyle} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (mode === 'a4-duplex') {
    // A4 Duplex: Fronts printed on one page, Backs printed on the very next page
    // Needs pageBreakAfter.
    // 10 pairs fit on one A4 (2 columns of 5)
    // To make it align on duplex, the left column on Front page must match the right column on Back page.
    
    // Split into chunks of 10
    const pages = [];
    for (let i = 0; i < copies; i += 10) {
      pages.push(cards.slice(i, i + 10));
    }

    return (
      <div className="w-full" style={{ width: '8.27in' }}>
        {pages.map((pageGroup, pIndex) => (
          <React.Fragment key={pIndex}>
            {/* FRONT PAGE */}
            <div style={{ pageBreakAfter: 'always', padding: '0.5in', height: '11.69in', boxSizing: 'border-box' }}>
              <p className="text-xs text-gray-300 mb-4 invisible">Fronts</p>
              <div className="grid grid-cols-2 gap-x-[1in] gap-y-[0.5in]">
                {pageGroup.map((_, i) => (
                  <div key={`f-${i}`} className="flex justify-center">
                    <img src={frontImg} alt="Front" style={cardStyle} />
                  </div>
                ))}
              </div>
            </div>

            {/* BACK PAGE (Mirrored for actual physical duplex alignment) */}
            <div style={{ pageBreakAfter: 'always', padding: '0.5in', height: '11.69in', boxSizing: 'border-box' }}>
              <p className="text-xs text-gray-300 mb-4 invisible">Backs</p>
              <div className="grid grid-cols-2 gap-x-[1in] gap-y-[0.5in]" dir="rtl">
                {pageGroup.map((_, i) => (
                  <div key={`b-${i}`} className="flex justify-center" dir="ltr">
                    <img src={backImg} alt="Back" style={cardStyle} />
                  </div>
                ))}
              </div>
            </div>
          </React.Fragment>
        ))}
      </div>
    );
  }

  return null;
}

export default App;
