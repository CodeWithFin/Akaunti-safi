import { useState } from 'react';
import api from '../../utils/api';
import { Upload, FileText, CheckCircle, XCircle, Loader, MessageSquare, Copy } from 'lucide-react';

interface ImportComponentProps {
  onImport: () => void;
}

export default function ImportComponent({ onImport }: ImportComponentProps) {
  const [file, setFile] = useState<File | null>(null);
  const [pasteText, setPasteText] = useState('');
  const [loading, setLoading] = useState(false);
  const [pasteLoading, setPasteLoading] = useState(false);
  const [parsedPreview, setParsedPreview] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'file' | 'paste'>('paste');
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setMessage(null);
    }
  };

  const handleImport = async () => {
    if (!file) return;

    setLoading(true);
    setMessage(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await api.post('/transactions/import', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setMessage({
        type: 'success',
        text: `Successfully imported ${response.data.created} transactions. ${response.data.skipped} duplicates skipped.`,
      });

      setFile(null);
      onImport();
    } catch (error: any) {
      setMessage({
        type: 'error',
        text: error.response?.data?.error || 'Failed to import transactions',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleParse = async () => {
    if (!pasteText.trim()) return;

    setPasteLoading(true);
    setMessage(null);
    setParsedPreview(null);

    try {
      const parseResponse = await api.post('/transactions/parse', { message: pasteText.trim() });

      if (parseResponse.data.transaction) {
        setParsedPreview(parseResponse.data.transaction);
        setMessage({
          type: 'success',
          text: 'Message parsed successfully! Review the details below and click Import to save.',
        });
      } else {
        setMessage({
          type: 'error',
          text: parseResponse.data.error || 'Could not parse the message. Please check the format.',
        });
      }
    } catch (error: any) {
      let errorMessage = error.response?.data?.error || 'Failed to parse message';
      if (error.response?.data?.hint) {
        errorMessage += '\n\n' + error.response.data.hint;
      }
      if (error.response?.data?.receivedMessage && process.env.NODE_ENV === 'development') {
        console.log('Received message:', error.response.data.receivedMessage);
      }
      setMessage({
        type: 'error',
        text: errorMessage,
      });
      setParsedPreview(null);
    } finally {
      setPasteLoading(false);
    }
  };

  const handleImportParsed = async () => {
    if (!parsedPreview) return;

    setPasteLoading(true);
    setMessage(null);

    try {
      const saveResponse = await api.post('/transactions/import-single', {
        transaction: parsedPreview,
      });

      setMessage({
        type: 'success',
        text: `Successfully imported: ${parsedPreview.description} (Ksh${parsedPreview.amount.toFixed(2)})`,
      });

      setPasteText('');
      setParsedPreview(null);
      onImport();
    } catch (saveError: any) {
      setMessage({
        type: 'error',
        text: saveError.response?.data?.error || 'Failed to save transaction',
      });
    } finally {
      setPasteLoading(false);
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const pastedText = e.clipboardData.getData('text');
    setPasteText(pastedText);
  };

  return (
    <div className="bg-white rounded-2xl border-2 border-black p-6 space-y-4 brutal-shadow">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-[#ff9ebb] rounded-lg border-2 border-black flex items-center justify-center">
          <Upload className="w-6 h-6 stroke-[1.5] text-black" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-black">Import M-Pesa Transactions</h3>
          <span className="text-xs font-bold px-2 py-0.5 rounded border-2 border-black bg-[#fde047] text-black uppercase tracking-wide inline-block mt-1">
            Parse & Import
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b-2 border-black">
        <button
          onClick={() => setActiveTab('paste')}
          className={`px-4 py-2 text-sm font-bold transition-all border-b-2 ${
            activeTab === 'paste'
              ? 'border-black text-black'
              : 'border-transparent text-zinc-500 hover:text-black'
          }`}
        >
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4" />
            Paste Message
          </div>
        </button>
        <button
          onClick={() => setActiveTab('file')}
          className={`px-4 py-2 text-sm font-bold transition-all border-b-2 ${
            activeTab === 'file'
              ? 'border-black text-black'
              : 'border-transparent text-zinc-500 hover:text-black'
          }`}
        >
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Upload File
          </div>
        </button>
      </div>

      {/* Paste Tab */}
      {activeTab === 'paste' && (
        <div className="space-y-4">
          <p className="text-sm font-medium text-zinc-600">
            Paste your M-Pesa SMS message here. The system will automatically parse and import the transaction.
          </p>

          <div className="space-y-3">
            <textarea
              value={pasteText}
              onChange={(e) => setPasteText(e.target.value)}
              onPaste={handlePaste}
              placeholder="Paste M-Pesa SMS message here...&#10;&#10;Example:&#10;RM0.00 Confirmed. You have received Ksh100.00 from JOHN DOE 254712345678 on 1/1/2024 at 10:30 AM. New M-PESA balance is Ksh500.00. Transaction cost, Ksh0.00. Transaction ID: ABC123XYZ"
              className="w-full h-32 px-4 py-3 rounded-lg bg-white border-2 border-black text-black placeholder-zinc-500 focus:outline-none focus:border-[#86efac] transition-all resize-none font-mono text-sm font-medium"
              disabled={pasteLoading}
            />

            <div className="flex items-center justify-between">
              <button
                onClick={() => {
                  setPasteText('');
                  setParsedPreview(null);
                  setMessage(null);
                }}
                className="text-sm font-bold text-zinc-600 hover:text-black transition-colors"
              >
                Clear
              </button>
              <button
                onClick={handleParse}
                disabled={!pasteText.trim() || pasteLoading}
                className="px-6 py-2.5 rounded-lg bg-black text-white text-sm font-bold border-2 border-black brutal-shadow brutal-hover transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {pasteLoading ? (
                  <>
                    <Loader className="w-4 h-4 animate-spin" />
                    Parsing...
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Parse Message
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Parsed Preview */}
          {parsedPreview && (
            <div className="mt-4 p-4 rounded-xl bg-[#86efac] border-2 border-black space-y-3 brutal-shadow-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-black" />
                <span className="text-sm font-bold text-black">Parsed Transaction</span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm font-bold">
                <div>
                  <span className="text-black/70">Type:</span>
                  <span className={`ml-2 ${parsedPreview.type === 'INFLOW' ? 'text-green-700' : 'text-red-700'}`}>
                    {parsedPreview.type === 'INFLOW' ? 'Income' : 'Expense'}
                  </span>
                </div>
                <div>
                  <span className="text-black/70">Amount:</span>
                  <span className="ml-2 text-black">Ksh{parsedPreview.amount.toFixed(2)}</span>
                </div>
                <div>
                  <span className="text-black/70">Date:</span>
                  <span className="ml-2 text-black">
                    {new Date(parsedPreview.date).toLocaleDateString()}
                  </span>
                </div>
                {parsedPreview.party && (
                  <div>
                    <span className="text-black/70">Party:</span>
                    <span className="ml-2 text-black">{parsedPreview.party}</span>
                  </div>
                )}
                <div className="col-span-2">
                  <span className="text-black/70">Description:</span>
                  <span className="ml-2 text-black">{parsedPreview.description}</span>
                </div>
              </div>
              <button
                onClick={handleImportParsed}
                disabled={pasteLoading}
                className="w-full px-6 py-2.5 rounded-lg bg-black text-white text-sm font-bold border-2 border-black brutal-shadow brutal-hover transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {pasteLoading ? (
                  <>
                    <Loader className="w-4 h-4 animate-spin" />
                    Importing...
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4" />
                    Import Transaction
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      )}

      {/* File Upload Tab */}
      {activeTab === 'file' && (
        <div className="space-y-4">
          <p className="text-sm font-medium text-zinc-600">
            Upload a TXT or CSV file containing your M-Pesa SMS messages. The system will automatically parse and
            categorize your transactions.
          </p>

          <div className="flex items-center gap-4">
            <label className="flex-1 cursor-pointer">
              <input
                type="file"
                accept=".txt,.csv"
                onChange={handleFileChange}
                className="hidden"
                disabled={loading}
              />
              <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-white border-2 border-black hover:border-[#86efac] transition-all font-medium">
                <FileText className="w-5 h-5 text-black" />
                <span className="text-sm text-black font-bold">
                  {file ? file.name : 'Choose file...'}
                </span>
              </div>
            </label>

            <button
              onClick={handleImport}
              disabled={!file || loading}
              className="px-6 py-3 rounded-lg bg-black text-white text-sm font-bold border-2 border-black brutal-shadow brutal-hover transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {loading ? (
                <>
                  <Loader className="w-4 h-4 animate-spin" />
                  Importing...
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4" />
                  Import
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {message && (
        <div
          className={`p-4 rounded-xl border-2 border-black flex items-center gap-2 text-sm font-bold ${
            message.type === 'success'
              ? 'bg-[#86efac] text-black'
              : 'bg-red-50 text-red-700 border-red-500'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle className="w-4 h-4" />
          ) : (
            <XCircle className="w-4 h-4" />
          )}
          {message.text}
        </div>
      )}
    </div>
  );
}
