'use client';

import { useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { normalizeRetrievalCode, parseRetrievalInput, retrievalCodeHint, retrievalPath } from '@/lib/retrieval-code';
import { RetrieveClient } from '@/components/RetrieveClient';

function RetrievePageContent() {
  const searchParams = useSearchParams();
  const codes = searchParams.getAll('code');
  const codeFromUrl = codes.length === 1 ? normalizeRetrievalCode(codes[0]) : '';
  const [input, setInput] = useState('');
  const [invalidInput, setInvalidInput] = useState(false);
  const invalidLink = codes.length > 0 && !codeFromUrl && !input;

  const handleRetrieve = () => {
    const code = parseRetrievalInput(input, window.location.origin);
    if (!code) {
      setInvalidInput(true);
      return;
    }
    setInvalidInput(false);
    window.history.pushState(null, '', retrievalPath(code));
  };

  const handleBack = () => {
    setInput('');
    window.history.pushState(null, '', '/retrieve/');
  };

  if (codeFromUrl) {
    return <RetrieveClient key={codeFromUrl} code={codeFromUrl} onBack={handleBack} />;
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link href="/" className="text-green-600 hover:text-green-800 text-sm">
            ← 返回首页
          </Link>
          <div className="text-8xl mb-6 mt-4">📥</div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">提取文件</h1>
          <p className="text-xl text-gray-600">
            输入取件码或粘贴取件链接
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <form className="space-y-6" onSubmit={(event) => {
            event.preventDefault();
            handleRetrieve();
          }}>
            <div>
              <label htmlFor="retrieve-input" className="block text-sm font-medium text-gray-700 mb-3">
                取件码或取件链接
              </label>
              <input
                id="retrieve-input"
                type="text"
                value={input}
                onChange={(event) => {
                  setInput(event.target.value);
                  setInvalidInput(false);
                }}
                placeholder="输入取件码或粘贴完整链接"
                autoCapitalize="none"
                autoComplete="off"
                spellCheck={false}
                aria-invalid={invalidInput || invalidLink}
                aria-describedby="retrieve-hint"
                className="w-full p-4 text-base border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
              />
              <p id="retrieve-hint" className="mt-2 text-xs text-gray-500">{retrievalCodeHint}</p>
              {(invalidInput || invalidLink) && (
                <p role="alert" className="mt-2 text-sm text-red-700">请检查取件码或 PocketChest 取件链接是否完整。</p>
              )}
            </div>
            
            <button
              type="submit"
              disabled={!input.trim()}
              className="w-full py-4 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed font-semibold text-lg transition-colors"
            >
              提取文件
            </button>
            
            <div className="text-center">
              <p className="text-sm text-gray-500">
                还没有取件码？{' '}
                <Link href="/share" className="text-green-600 hover:text-green-800 font-medium">
                  去分享文件
                </Link>
              </p>
            </div>
          </form>
        </div>

        <div className="mt-8 text-center">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h3 className="font-medium text-gray-900 mb-2">使用方法：</h3>
            <div className="text-sm text-gray-600 space-y-1">
              <p>• 输入取件码或粘贴取件链接</p>
              <p>• 查看文字并下载分享的文件</p>
              <p>• 文件将在设定的有效期后过期</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function RetrievePage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin text-4xl mb-4">⏳</div>
          <p className="text-xl">正在加载…</p>
        </div>
      </main>
    }>
      <RetrievePageContent />
    </Suspense>
  );
}
