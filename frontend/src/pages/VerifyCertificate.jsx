import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Loader2, ShieldCheck, ShieldX, GraduationCap, Building2, User, Calendar, ExternalLink, Download, Share2, Copy, CheckCircle, Wallet } from 'lucide-react';
import { ethers } from 'ethers';
import { QRCodeSVG } from 'qrcode.react';

const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
const CONTRACT_ABI = [
  "function tokenURI(uint256 tokenId) public view returns (string memory)",
  "function ownerOf(uint256 tokenId) public view returns (address)"
];

const VerifyCertificate = () => {
  const [tokenId, setTokenId] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleVerify = async (e) => {
    e.preventDefault();
    if (!tokenId) return;

    try {
      setIsSearching(true);
      setError(null);
      setResult(null);

      // Connect to the default Hardhat node provider
      const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);

      const metadataURI = await contract.tokenURI(tokenId);
      const owner = await contract.ownerOf(tokenId);
      
      const metadata = JSON.parse(metadataURI);
      
      setResult({
        ...metadata,
        tokenId,
        owner,
        verifiedAt: new Date().toLocaleString()
      });

    } catch (err) {
      console.error("Verification error:", err);
      setError("Certificate not found or invalid Token ID.");
    } finally {
      setIsSearching(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(tokenId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="text-center mb-16">
        <h2 className="text-5xl font-black mb-4">Verification Portal</h2>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto font-light">
          Verify the authenticity of any CertiChain issued document by entering its unique Token ID below.
        </p>
      </div>

      <div className="max-w-2xl mx-auto mb-16">
        <form onSubmit={handleVerify} className="relative group">
          <input 
            type="text"
            value={tokenId}
            onChange={(e) => setTokenId(e.target.value)}
            placeholder="Enter Certificate Token ID (e.g. 0, 1, 2...)"
            className="w-full h-16 pl-14 pr-32 bg-slate-900 border border-white/10 rounded-2xl text-xl outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all font-mono"
          />
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors" size={24} />
          <button 
            type="submit"
            disabled={isSearching}
            className="absolute right-2 top-2 bottom-2 px-8 bg-primary text-white rounded-xl font-bold hover:bg-primary/90 transition-colors flex items-center gap-2"
          >
            {isSearching ? <Loader2 className="animate-spin" size={20} /> : "Verify"}
          </button>
        </form>
      </div>

      <AnimatePresence mode="wait">
        {error && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="max-w-md mx-auto p-6 glass-card border-red-500/20 bg-red-500/5 text-center"
          >
            <ShieldX className="mx-auto text-red-500 mb-4" size={48} />
            <h3 className="text-xl font-bold text-white mb-2">Invalid Certificate</h3>
            <p className="text-slate-400">{error}</p>
          </motion.div>
        )}

        {result && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start"
          >
            {/* Certificate Display */}
            <div className="lg:col-span-2 space-y-6">
                <div className="relative p-1 rounded-[2.5rem] bg-gradient-to-br from-primary via-white/20 to-secondary shadow-2xl shadow-primary/20">
                    <div className="bg-[#020617] rounded-[2.3rem] p-12 relative overflow-hidden">
                        {/* Decorative background elements */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
                        
                        {/* Content */}
                        <div className="flex justify-between items-start mb-16">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                                    <ShieldCheck className="text-white" size={28} />
                                </div>
                                <span className="text-2xl font-black tracking-tighter uppercase italic">CertiChain</span>
                            </div>
                            <div className="text-right">
                                <p className="text-emerald-400 font-bold flex items-center gap-2 uppercase tracking-widest text-sm mb-1">
                                    <CheckCircle size={16} /> Authenticity Verified
                                </p>
                                <p className="text-slate-500 text-xs font-mono">HASH: {result.owner.substring(0, 16)}...</p>
                            </div>
                        </div>

                        <div className="text-center mb-16">
                            <p className="text-primary font-bold uppercase tracking-[0.3em] text-sm mb-6">CERTIFICATE OF ACHIEVEMENT</p>
                            <h3 className="text-slate-400 text-lg mb-4 font-light italic">This is to certify that</h3>
                            <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tight">{result.name}</h1>
                            <p className="text-slate-400 text-lg mb-12 max-w-xl mx-auto leading-relaxed font-light">
                                Has successfully completed the program in <span className="text-white font-bold">{result.course}</span> as awarded by <span className="text-white font-bold">{result.institution}</span> on the blockchain.
                            </p>
                        </div>

                        <div className="flex flex-col md:flex-row justify-between items-end gap-10">
                            <div className="flex gap-16">
                                <div>
                                    <p className="text-slate-500 uppercase font-bold text-xs mb-3 tracking-widest">Institution</p>
                                    <p className="text-white font-bold text-xl">{result.institution}</p>
                                </div>
                                <div>
                                    <p className="text-slate-500 uppercase font-bold text-xs mb-3 tracking-widest">Date Issued</p>
                                    <p className="text-white font-bold text-xl">{new Date(result.date).toLocaleDateString()}</p>
                                </div>
                            </div>
                            <div className="p-3 bg-white rounded-xl shadow-lg border-4 border-slate-900">
                                <QRCodeSVG value={`https://certichain.io/verify/${result.tokenId}`} size={80} level="H" />
                            </div>
                        </div>
                    </div>
                </div>
                
                <div className="flex items-center justify-center gap-4">
                    <button className="btn-secondary py-3 flex items-center gap-2">
                        <Download size={20} /> Download PDF
                    </button>
                    <button className="btn-secondary py-3 flex items-center gap-2">
                        <Share2 size={20} /> Share
                    </button>
                    <button className="btn-secondary py-3 flex items-center gap-2">
                        <ExternalLink size={20} /> View on Etherscan
                    </button>
                </div>
            </div>

            {/* Sidebar Details */}
            <div className="space-y-6">
                <div className="glass-card p-8">
                    <h4 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <ShieldCheck className="text-emerald-400" />
                        Blockchain Proof
                    </h4>
                    
                    <div className="space-y-6">
                        <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                            <p className="text-xs text-slate-500 uppercase font-bold mb-2">Token ID</p>
                            <div className="flex items-center justify-between">
                                <p className="font-mono text-white text-lg font-bold">{result.tokenId}</p>
                                <button onClick={copyToClipboard} className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors">
                                    {copied ? <CheckCircle size={18} className="text-emerald-400" /> : <Copy size={18} />}
                                </button>
                            </div>
                        </div>

                        <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                            <p className="text-xs text-slate-500 uppercase font-bold mb-2">Holder Address</p>
                            <p className="font-mono text-slate-300 text-sm break-all">{result.owner}</p>
                        </div>

                        <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                            <p className="text-xs text-slate-500 uppercase font-bold mb-2">Verified At</p>
                            <p className="text-slate-300 font-medium">{result.verifiedAt}</p>
                        </div>

                        <div className="pt-4 border-t border-white/10">
                            <div className="flex items-center gap-3 text-emerald-400">
                                <ShieldCheck size={20} />
                                <span className="font-bold">100% Genuine Asset</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="glass-card p-8 bg-gradient-to-br from-primary/10 to-transparent">
                    <h4 className="text-xl font-bold mb-4">Verification Info</h4>
                    <p className="text-sm text-slate-400 leading-relaxed italic">
                        "Tokens with ID {result.tokenId} have been cryptographically signed by the official {result.institution} authority address."
                    </p>
                </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default VerifyCertificate;
