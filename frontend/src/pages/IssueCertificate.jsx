import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useWallet } from '../context/WalletContext';
import { ShieldCheck, User, GraduationCap, Building2, Calendar, Loader2, Sparkles, AlertCircle, Wallet, CheckCircle2 } from 'lucide-react';
import { ethers } from 'ethers';
import confetti from 'canvas-confetti';

// You'll need the contract address and ABI after deployment
const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; // Default for local HH
const CONTRACT_ABI = [
  "function mintCertificate(address student, string memory metadataURI) public returns (uint256)",
  "event CertificateMinted(uint256 indexed tokenId, address indexed student, string metadataURI)"
];

const IssueCertificate = () => {
  const { account, signer, connectWallet } = useWallet();
  const [formData, setFormData] = useState({
    studentName: '',
    courseName: '',
    institutionName: '',
    studentAddress: '',
  });
  const [isMinting, setIsMinting] = useState(false);
  const [successData, setSuccessData] = useState(null);
  const [error, setError] = useState(null);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleMint = async (e) => {
    e.preventDefault();
    if (!signer) return;

    try {
      setIsMinting(true);
      setError(null);
      setSuccessData(null);

      // In a real app, you would upload to IPFS here
      // For this demo, we'll just use a JSON string as the metadataURI
      const metadata = {
        name: formData.studentName,
        course: formData.courseName,
        institution: formData.institutionName,
        date: new Date().toISOString(),
      };
      const metadataURI = JSON.stringify(metadata);

      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
      
      const tx = await contract.mintCertificate(formData.studentAddress, metadataURI);
      const receipt = await tx.wait();

      // Find the CertificateMinted event
      const event = receipt.logs.find(log => {
        try {
          const parsed = contract.interface.parseLog(log);
          return parsed.name === 'CertificateMinted';
        } catch (e) { return false; }
      });

      const tokenId = event ? contract.interface.parseLog(event).args.tokenId.toString() : "Success";
      
      setSuccessData(tokenId);
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#0ea5e9', '#8b5cf6', '#ffffff']
      });

      // Reset form
      setFormData({
        studentName: '',
        courseName: '',
        institutionName: '',
        studentAddress: '',
      });

    } catch (err) {
      console.error("Minting error:", err);
      setError(err.reason || "Transaction failed. Make sure you are the contract owner.");
    } finally {
      setIsMinting(false);
    }
  };

  if (!account) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <div className="glass-card p-12 max-w-lg mx-auto">
          <ShieldCheck className="mx-auto text-primary mb-6" size={64} />
          <h2 className="text-3xl font-bold mb-4">Admin Authentication Required</h2>
          <p className="text-slate-400 mb-8 leading-relaxed">Please connect your authorized administrator wallet to issue new certificates.</p>
          <button onClick={connectWallet} className="btn-primary w-full py-4 uppercase tracking-widest font-black">
            Connect Wallet
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Form Side */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-8 md:p-12 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <GraduationCap size={120} />
          </div>

          <h2 className="text-3xl font-black mb-2 flex items-center gap-3">
            <Sparkles className="text-yellow-400" />
            Issue Certificate
          </h2>
          <p className="text-slate-400 mb-10 font-light">Mint a permanent NFT credential for a student.</p>

          <form onSubmit={handleMint} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-400 flex items-center gap-2">
                <User size={16} /> Student Name
              </label>
              <input 
                required
                name="studentName"
                value={formData.studentName}
                onChange={handleInputChange}
                placeholder="Alin Masih"
                className="input-field"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-400 flex items-center gap-2">
                <GraduationCap size={16} /> Course / Degree
              </label>
              <input 
                required
                name="courseName"
                value={formData.courseName}
                onChange={handleInputChange}
                placeholder="B.Tech CSE"
                className="input-field"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-400 flex items-center gap-2">
                <Building2 size={16} /> Institution
              </label>
              <input 
                required
                name="institutionName"
                value={formData.institutionName}
                onChange={handleInputChange}
                placeholder="SSIPMT Raipur"
                className="input-field"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-400 flex items-center gap-2">
                <Wallet size={16} /> Recipient Wallet Address
              </label>
              <input 
                required
                name="studentAddress"
                value={formData.studentAddress}
                onChange={handleInputChange}
                placeholder="0x..."
                className="input-field font-mono"
              />
            </div>

            {error && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center gap-3 text-sm">
                <AlertCircle size={18} />
                {error}
              </div>
            )}

            <button 
              type="submit" 
              disabled={isMinting}
              className="btn-primary w-full h-14 uppercase tracking-wider font-bold relative group"
            >
              <span className={isMinting ? 'opacity-0' : 'opacity-100'}>Mint Certificate NFT</span>
              {isMinting && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Loader2 className="animate-spin" size={24} />
                </div>
              )}
            </button>
          </form>
        </motion.div>

        {/* Preview Side */}
        <div className="space-y-8">
           <AnimatePresence>
            {successData && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center"
              >
                <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                  <CheckCircle2 className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Minting Successful!</h3>
                <p className="text-slate-400 mb-4">NFT Token ID: <span className="font-mono text-emerald-400 font-bold">{successData}</span></p>
                <div className="flex gap-4">
                    <button onClick={() => setSuccessData(null)} className="btn-secondary flex-1 py-2 text-sm">Close</button>
                    <button className="btn-primary flex-1 py-2 text-sm">View on Chain</button>
                </div>
              </motion.div>
            )}
           </AnimatePresence>

           <div className="glass-card p-1">
             <div className="bg-[#020617] rounded-[15px] overflow-hidden relative group">
                {/* stylized certificate card preview */}
                <div className="h-64 bg-gradient-to-br from-slate-900 to-slate-950 flex flex-col items-center justify-center p-8 border-b border-white/5 relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary to-transparent" />
                    <ShieldCheck size={80} className="text-primary mb-4 opacity-50 group-hover:scale-110 transition-transform duration-500" />
                    <div className="h-2 w-32 bg-primary/20 rounded-full mt-2" />
                </div>
                <div className="p-8 space-y-4">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-1">Preview</p>
                            <h4 className="text-xl font-bold text-white mb-1">
                                {formData.courseName || "B.Tech CSE"}
                            </h4>
                            <p className="text-primary font-medium">{formData.institutionName || "SSIPMT Raipur"}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-xs text-slate-500 uppercase font-bold">Token ID</p>
                            <p className="font-mono text-slate-400 italic">PENDING</p>
                        </div>
                    </div>
                    <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                        <div>
                            <p className="text-xs text-slate-500 uppercase font-bold mb-1">Recipient</p>
                            <p className="text-white font-medium">{formData.studentName || "Alin Masih"}</p>
                        </div>
                        <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center border border-white/10 group-hover:border-primary/50 transition-colors">
                            <GraduationCap className="text-slate-500 group-hover:text-primary transition-colors" />
                        </div>
                    </div>
                </div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default IssueCertificate;
