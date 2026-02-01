/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { ChevronUp, Copy, Check, ExternalLink } from 'lucide-react';

type VerificationMethod = 'adsense' | 'ads_txt' | 'meta_tag';

const SiteVerification: React.FC = () => {
  const [method, setMethod] = useState<VerificationMethod>('adsense');
  const [isPlaced, setIsPlaced] = useState(false);
  const [copied, setCopied] = useState(false);

  const snippets = {
    adsense: `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6852247392792091" crossorigin="anonymous"></script>`,
    ads_txt: `google.com, pub-6852247392792091, DIRECT, f08c47fec0942fa0`,
    meta_tag: `<meta name="google-adsense-account" content="ca-pub-6852247392792091">`
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(snippets[method]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-[#282828]">
      <div className="w-full max-w-3xl bg-white text-[#3c4043] rounded-lg shadow-sm overflow-hidden border border-[#dadce0]">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#dadce0]">
          <div className="flex items-center gap-3">
            <span className="p-1 bg-[#f1f3f4] rounded text-[#5f6368]">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
            </span>
            <h1 className="text-base font-medium">Verify site ownership</h1>
          </div>
          <ChevronUp className="text-[#5f6368]" size={20} />
        </div>

        {/* Content */}
        <div className="p-8 space-y-6">
          <div>
            <p className="text-sm mb-4">Select verification method:</p>
            <div className="flex flex-wrap gap-6">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="radio" 
                  name="v-method" 
                  checked={method === 'adsense'} 
                  onChange={() => { setMethod('adsense'); setIsPlaced(false); }}
                  className="w-5 h-5 accent-[#1a73e8]" 
                />
                <span className="text-sm">AdSense code snippet</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="radio" 
                  name="v-method" 
                  checked={method === 'ads_txt'} 
                  onChange={() => { setMethod('ads_txt'); setIsPlaced(false); }}
                  className="w-5 h-5 accent-[#1a73e8]" 
                />
                <span className="text-sm">Ads.txt snippet</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="radio" 
                  name="v-method" 
                  checked={method === 'meta_tag'} 
                  onChange={() => { setMethod('meta_tag'); setIsPlaced(false); }}
                  className="w-5 h-5 accent-[#1a73e8]" 
                />
                <span className="text-sm">Meta tag</span>
              </label>
            </div>
          </div>

          <div className="text-sm text-[#5f6368] leading-relaxed">
            {method === 'adsense' && (
              <>
                To get your site ready to show ads, copy and paste this code between the <code className="bg-[#f1f3f4] px-1 rounded">&lt;head&gt;&lt;/head&gt;</code> tags on each page of your site. 
                <a href="#" className="text-[#1a73e8] hover:underline inline-flex items-center ml-1">Learn more about the AdSense code.</a>
              </>
            )}
            {method === 'ads_txt' && (
              <>
                To get your site ready to show ads, copy and paste the text below into each ads.txt file and upload to your site's root directory. If you have an existing ads.txt file, just paste the text into each file.
                <a href="#" className="text-[#1a73e8] hover:underline inline-flex items-center ml-1">Learn more about creating an ads.txt file.</a>
              </>
            )}
            {method === 'meta_tag' && (
              <>
                To get your site ready to show ads, copy and paste this HTML <code className="bg-[#f1f3f4] px-1 rounded">&lt;meta&gt;</code> tag between the <code className="bg-[#f1f3f4] px-1 rounded">&lt;head&gt;&lt;/head&gt;</code> tags on each page of your site.
                <a href="#" className="text-[#1a73e8] hover:underline inline-flex items-center ml-1">Learn more about using HTML &lt;meta&gt; tag to connect the site.</a>
              </>
            )}
          </div>

          <div className="relative group">
            <div className="text-sm text-[#5f6368] mb-1">
              {method === 'adsense' ? 'Your AdSense code' : method === 'ads_txt' ? '' : ''}
            </div>
            <div className="bg-[#f8f9fa] border border-[#dadce0] rounded p-4 font-mono text-sm break-all leading-normal min-h-[100px] flex items-center">
              {snippets[method]}
              {method !== 'adsense' && (
                <button 
                  onClick={handleCopy}
                  className="absolute bottom-4 right-4 flex items-center gap-2 border border-[#dadce0] bg-white px-3 py-1.5 rounded hover:bg-[#f1f3f4] transition-colors text-[#1a73e8] font-medium"
                >
                  {copied ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              )}
            </div>
            {method === 'adsense' && (
               <button 
                onClick={handleCopy}
                className="mt-2 text-[#1a73e8] font-medium text-sm hover:underline"
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            )}
          </div>

          <div className="flex items-center justify-between pt-4">
            <label className="flex items-center gap-3 cursor-pointer">
              <input 
                type="checkbox" 
                checked={isPlaced} 
                onChange={(e) => setIsPlaced(e.target.checked)}
                className="w-5 h-5 rounded border-[#5f6368] accent-[#1a73e8]" 
              />
              <span className="text-sm">
                {method === 'adsense' && "I've placed the code"}
                {method === 'ads_txt' && "I've published the ads.txt file"}
                {method === 'meta_tag' && "I've placed the HTML <meta> tag"}
              </span>
            </label>
            <button 
              className={`px-6 py-2 rounded font-medium transition-colors ${isPlaced ? 'bg-[#1a73e8] text-white hover:bg-[#1557b0]' : 'bg-[#e0e0e0] text-[#757575] cursor-not-allowed'}`}
              disabled={!isPlaced}
            >
              Verify
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SiteVerification;