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
    <div className="glass-panel rounded-xl p-6 space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-rose-500/20 flex items-center justify-center">
          <Upload className="w-5 h-5 text-rose-500" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">Import M-Pesa Transactions</h3>
          <span className="text-[10px] px-2 py-0.5 rounded border border-zinc-700 text-zinc-400 bg-zinc-800/50 uppercase tracking-wide inline-block mt-1">
            Parse & Import
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-zinc-800">
        <button
          onClick={() => setActiveTab('paste')}
          className={`px-4 py-2 text-xs font-semibold transition-colors border-b-2 ${
            activeTab === 'paste'
              ? 'border-rose-500 text-white'
              : 'border-transparent text-zinc-400 hover:text-white'
          }`}
        >
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4" />
            Paste Message
          </div>
        </button>
        <button
          onClick={() => setActiveTab('file')}
          className={`px-4 py-2 text-xs font-semibold transition-colors border-b-2 ${
            activeTab === 'file'
              ? 'border-rose-500 text-white'
              : 'border-transparent text-zinc-400 hover:text-white'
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
          <p className="text-sm text-zinc-400">
            Paste your M-Pesa SMS message here. The system will automatically parse and import the transaction.
          </p>
          
          <div className="space-y-3">
            <textarea
              value={pasteText}
              onChange={(e) => setPasteText(e.target.value)}
              onPaste={handlePaste}
              placeholder="Paste M-Pesa SMS message here...&#10;&#10;Example:&#10;RM0.00 Confirmed. You have received Ksh100.00 from JOHN DOE 254712345678 on 1/1/2024 at 10:30 AM. New M-PESA balance is Ksh500.00. Transaction cost, Ksh0.00. Transaction ID: ABC123XYZ"
              className="w-full h-32 px-4 py-3 rounded-lg bg-zinc-900/50 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-rose-500/50 transition-colors resize-none font-mono text-sm"
              disabled={pasteLoading}
            />
            
            <div className="flex items-center justify-between">
              <button
                onClick={() => {
                  setPasteText('');
                  setParsedPreview(null);
                  setMessage(null);
                }}
                className="text-xs text-zinc-500 hover:text-zinc-400 transition-colors"
              >
                Clear
              </button>
              <button
                onClick={handleParse}
                disabled={!pasteText.trim() || pasteLoading}
                className="px-6 py-2.5 rounded-full bg-white text-black text-sm font-semibold hover:bg-rose-500 hover:text-white transition-all duration-300 shadow-lg shadow-white/10 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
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
            <div className="mt-4 p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 space-y-3">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-400" />
                <span className="text-sm font-semibold text-emerald-400">Parsed Transaction</span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-zinc-400">Type:</span>
                  <span className={`ml-2 font-medium ${parsedPreview.type === 'INFLOW' ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {parsedPreview.type === 'INFLOW' ? 'Income' : 'Expense'}
                  </span>
                </div>
                <div>
                  <span className="text-zinc-400">Amount:</span>
                  <span className="ml-2 font-medium text-white">
                    Ksh{parsedPreview.amount.toFixed(2)}
                  </span>
                </div>
                <div>
                  <span className="text-zinc-400">Date:</span>
                  <span className="ml-2 font-medium text-white">
                    {new Date(parsedPreview.date).toLocaleDateString()}
                  </span>
                </div>
                {parsedPreview.party && (
                  <div>
                    <span className="text-zinc-400">Party:</span>
                    <span className="ml-2 font-medium text-white">{parsedPreview.party}</span>
                  </div>
                )}
                <div className="col-span-2">
                  <span className="text-zinc-400">Description:</span>
                  <span className="ml-2 font-medium text-white">{parsedPreview.description}</span>
                </div>
              </div>
              <button
                onClick={handleImportParsed}
                disabled={pasteLoading}
                className="w-full px-6 py-2.5 rounded-full bg-emerald-500 text-white text-sm font-semibold hover:bg-emerald-600 transition-all duration-300 shadow-lg shadow-emerald-900/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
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
          <p className="text-sm text-zinc-400">
            Upload a TXT or CSV file containing your M-Pesa SMS messages. The system will automatically
            parse and categorize your transactions.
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
              <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 transition-all duration-300 backdrop-blur-sm">
                <FileText className="w-5 h-5 text-zinc-400" />
                <span className="text-sm text-zinc-300 font-medium">
                  {file ? file.name : 'Choose file...'}
                </span>
              </div>
            </label>

            <button
              onClick={handleImport}
              disabled={!file || loading}
              className="px-6 py-3 rounded-full bg-white text-black text-sm font-semibold hover:bg-rose-500 hover:text-white transition-all duration-300 shadow-lg shadow-white/10 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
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
          className={`p-3 rounded-lg flex items-center gap-2 text-sm ${
            message.type === 'success'
              ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
              : 'bg-rose-500/10 border border-rose-500/20 text-rose-400'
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

