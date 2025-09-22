import React, { useState, useEffect, useMemo, useCallback } from 'react';

// Components
import { Header } from './components/Header';
import { ReceiptUploader } from './components/ReceiptUploader';
import { Welcome } from './components/Welcome';
import { Dashboard } from './components/Dashboard';
import { ReceiptList } from './components/ReceiptList';
import { Spinner } from './components/Spinner';
import { ReceiptDetailModal } from './components/ReceiptDetailModal';
import { DateRangeSelector, DateFilter } from './components/DateRangeSelector';
import { StoreFilter } from './components/StoreFilter';

// Services and Utils
import { analyzeReceipt } from './services/geminiService';
import { loadReceipts, saveReceipts } from './services/storageService';
import { compressImage } from './utils/image';
import { calculateChecksum } from './utils/checksum';
import { getInitialDateFilter } from './utils/date';
import { AuthProvider } from './contexts/AuthContext';

// Types
import type { Receipt } from './types';

function App() {
  const [receipts, setReceipts] = useState<Receipt[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedReceipt, setSelectedReceipt] = useState<Receipt | null>(null);
  const [dateFilter, setDateFilter] = useState<DateFilter>(getInitialDateFilter());
  const [selectedStore, setSelectedStore] = useState<string>('all');
  const [showUploader, setShowUploader] = useState(false);


  useEffect(() => {
    const receipts = loadReceipts();
    setReceipts(receipts);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      saveReceipts(receipts);
    }
  }, [receipts, isLoading]);

  const handleUpload = useCallback(async (files: FileList) => {
    setIsProcessing(true);
    setError(null);

    const newReceipts: Receipt[] = [];

    for (const file of Array.from(files)) {
      try {
        const reader = new FileReader();
        const readPromise = new Promise<string>((resolve, reject) => {
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = (error) => reject(error);
          reader.readAsDataURL(file);
        });

        const originalDataUrl = await readPromise;
        const compressedDataUrl = await compressImage(originalDataUrl);
        
        const checksum = await calculateChecksum(compressedDataUrl);
        if (receipts.some(r => r.id === checksum)) {
            console.warn(`Receipt with checksum ${checksum} already exists. Skipping.`);
            continue;
        }

        const base64Image = compressedDataUrl.split(',')[1];
        const mimeType = compressedDataUrl.match(/data:(.*);/)?.[1] || 'image/jpeg';
        
        const analysisResult = await analyzeReceipt(base64Image, mimeType);
        
        const newReceipt: Receipt = {
          id: checksum,
          image: compressedDataUrl,
          storeName: analysisResult.storeName,
          transactionId: analysisResult.transactionId,
          date: analysisResult.date,
          total: analysisResult.total,
          categories: analysisResult.categories,
        };
        newReceipts.push(newReceipt);

      } catch (err) {
        console.error("Error processing file:", err);
        setError(`Failed to process ${file.name}. Please try another image.`);
        // Stop processing further files if one fails
        break;
      }
    }

    if (newReceipts.length > 0) {
        setReceipts(prev => [...prev, ...newReceipts]);
        setShowUploader(false);
    }
    
    setIsProcessing(false);
  }, [receipts]);
  
  const filteredReceipts = useMemo(() => {
    return receipts
        .filter(r => {
            const receiptDate = new Date(`${r.date}T00:00:00`);
            return receiptDate >= dateFilter.startDate && receiptDate <= dateFilter.endDate;
        })
        .filter(r => selectedStore === 'all' || r.storeName === selectedStore);
  }, [receipts, dateFilter, selectedStore]);
  
  const availableStores = useMemo(() => {
      const allStores = receipts.map(r => r.storeName);
      return ['all', ...Array.from(new Set(allStores))];
  }, [receipts]);

  const renderContent = () => {
    if (isLoading) {
      return <div className="mt-16"><Spinner /></div>;
    }
    
    if (receipts.length === 0 && !isProcessing && !showUploader) {
        return <Welcome onAddReceipt={() => setShowUploader(true)} />;
    }

    return (
        <>
            <div className="mb-8 p-6 bg-white rounded-xl shadow-lg border border-gray-200">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex-1 w-full">
                        <h2 className="text-xl font-bold text-gray-700 mb-2 text-center md:text-left">Filter Receipts</h2>
                        <div className="flex flex-col sm:flex-row justify-center md:justify-start items-center gap-4">
                            <DateRangeSelector dateFilter={dateFilter} onDateFilterChange={setDateFilter} />
                            {availableStores.length > 2 && (
                                <StoreFilter stores={availableStores} selectedStore={selectedStore} onStoreChange={setSelectedStore} />
                            )}
                        </div>
                    </div>
                     <button 
                        onClick={() => setShowUploader(!showUploader)}
                        className="px-6 py-3 bg-green-600 text-white font-bold rounded-lg shadow-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-transform transform hover:scale-105 flex-shrink-0"
                     >
                        {showUploader ? 'Cancel Upload' : 'Scan New Receipt'}
                     </button>
                </div>

                {showUploader && (
                     <div className="mt-6 animate-fade-in">
                        <ReceiptUploader onUpload={handleUpload} disabled={isProcessing} />
                        {isProcessing && <div className="mt-4"><Spinner /> <p className="text-center text-gray-600 mt-2">Analyzing receipt... This may take a moment.</p></div>}
                        {error && <p className="mt-4 text-center text-red-600 bg-red-100 p-3 rounded-md">{error}</p>}
                    </div>
                )}
            </div>

            {receipts.length > 0 && !showUploader && (
                <>
                    <Dashboard receipts={filteredReceipts} />
                    <ReceiptList receipts={filteredReceipts} onSelectReceipt={setSelectedReceipt} />
                </>
            )}
        </>
    )
  }

  return (
    <AuthProvider>
        <div className="bg-gray-50 min-h-screen font-sans">
            <Header title="Receipt Scanner" />
            <main className="container mx-auto p-4 sm:p-6 lg:p-8">
               {renderContent()}
            </main>
            <ReceiptDetailModal receipt={selectedReceipt} onClose={() => setSelectedReceipt(null)} />
        </div>
    </AuthProvider>
  );
}

export default App;
