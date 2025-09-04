import { useState, useCallback, useEffect } from 'react';
import { Copy, RefreshCw, Shield, Check } from 'lucide-react';

export default function PasswordGenerator() {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(12);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeCharacters, setIncludeCharacters] = useState(true);
  const [copied, setCopied] = useState(false);

  const generatePassword = useCallback(() => {
    let charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (includeNumbers) charset += '0123456789';
    if (includeCharacters) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?';
    
    let result = '';
    for (let i = 0; i < length; i++) {
      result += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    setPassword(result);
  }, [length, includeNumbers, includeCharacters]);

  const copyPassword = async () => {
    if (password) {
      try {
        await navigator.clipboard.writeText(password);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error('Failed to copy password');
      }
    }
  };

  useEffect(() => {
    generatePassword();
  }, [generatePassword]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="relative">
        {/* Animated background elements */}
        <div className="absolute -inset-4 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-3xl blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute -inset-2 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-2xl blur-lg opacity-40"></div>
        
        {/* Main card */}
        <div className="relative w-full max-w-md mx-auto bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-6">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl mb-4 shadow-lg">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              Password Generator
            </h1>
            <p className="text-blue-100/70 text-sm mt-1">Create secure passwords instantly</p>
          </div>

          {/* Password Display */}
          <div className="mb-6">
            <div className="relative">
              <input 
                type="text" 
                readOnly 
                value={password} 
                placeholder="Your Secure Password"
                className="w-full bg-white/5 border border-white/20 rounded-xl p-4 pr-12 text-white placeholder-white/50 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-transparent transition-all duration-300" 
              />
              <button 
                onClick={copyPassword}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 p-2 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 text-white transition-all duration-300 hover:scale-105 active:scale-95"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            {copied && (
              <p className="text-green-300 text-xs mt-2 animate-fade-in">Password copied to clipboard!</p>
            )}
          </div>

          {/* Generate Button */}
          <button 
            onClick={generatePassword}
            className="w-full mb-6 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Generate New Password
          </button>

          {/* Controls */}
          <div className="space-y-6">
            {/* Length Slider */}
            <div>
              <label className="flex items-center justify-between text-white/90 text-sm font-medium mb-3">
                <span>Password Length</span>
                <span className="bg-white/10 px-3 py-1 rounded-lg font-mono">{length}</span>
              </label>
              <div className="relative">
                <input 
                  type="range" 
                  min="6" 
                  max="50" 
                  value={length} 
                  onChange={(e) => setLength(Number(e.target.value))} 
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>
            </div>

            {/* Checkboxes */}
            <div className="space-y-4">
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="relative">
                  <input 
                    type="checkbox" 
                    checked={includeNumbers} 
                    onChange={() => setIncludeNumbers(prev => !prev)} 
                    className="sr-only"
                  />
                  <div className={`w-6 h-6 rounded-lg border-2 transition-all duration-300 ${
                    includeNumbers 
                      ? 'bg-gradient-to-r from-cyan-400 to-blue-500 border-cyan-400' 
                      : 'border-white/30 bg-white/5'
                  } group-hover:scale-110`}>
                    {includeNumbers && <Check className="w-4 h-4 text-white absolute top-0.5 left-0.5" />}
                  </div>
                </div>
                <span className="text-white/90 select-none">Include Numbers (0-9)</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="relative">
                  <input 
                    type="checkbox" 
                    checked={includeCharacters} 
                    onChange={() => setIncludeCharacters(prev => !prev)} 
                    className="sr-only"
                  />
                  <div className={`w-6 h-6 rounded-lg border-2 transition-all duration-300 ${
                    includeCharacters 
                      ? 'bg-gradient-to-r from-purple-400 to-pink-500 border-purple-400' 
                      : 'border-white/30 bg-white/5'
                  } group-hover:scale-110`}>
                    {includeCharacters && <Check className="w-4 h-4 text-white absolute top-0.5 left-0.5" />}
                  </div>
                </div>
                <span className="text-white/90 select-none">Include Special Characters (!@#$%)</span>
              </label>
            </div>
          </div>

          {/* Password Strength Indicator */}
          <div className="mt-6 pt-6 border-t border-white/10">
            <div className="flex items-center justify-between text-sm">
              <span className="text-white/70">Strength:</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4].map((level) => (
                  <div 
                    key={level}
                    className={`w-8 h-2 rounded-full transition-all duration-300 ${
                      length >= level * 8 
                        ? level <= 2 
                          ? 'bg-gradient-to-r from-orange-400 to-red-500' 
                          : 'bg-gradient-to-r from-green-400 to-emerald-500'
                        : 'bg-white/20'
                    }`}
                  />
                ))}
              </div>
            </div>
            <p className="text-white/60 text-xs mt-2 text-center">
              {length < 8 ? 'Weak' : length < 16 ? 'Good' : length < 24 ? 'Strong' : 'Very Strong'}
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(45deg, #06b6d4, #3b82f6);
          cursor: pointer;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
          transition: all 0.3s ease;
        }
        
        .slider::-webkit-slider-thumb:hover {
          transform: scale(1.2);
          box-shadow: 0 4px 12px rgba(6, 182, 212, 0.4);
        }
        
        .slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(45deg, #06b6d4, #3b82f6);
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
          transition: all 0.3s ease;
        }
        
        .slider::-moz-range-thumb:hover {
          transform: scale(1.2);
          box-shadow: 0 4px 12px rgba(6, 182, 212, 0.4);
        }

        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}