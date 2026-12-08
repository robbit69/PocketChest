'use client';

import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';

const maxBytes = 1000;

export function HomeQrGenerator() {
  const [input, setInput] = useState('');
  const [qrValue, setQrValue] = useState('');
  const [error, setError] = useState('');

  return (
    <section className="mb-8 rounded-2xl border border-gray-100 bg-white p-5 shadow-md sm:p-6">
      <form onSubmit={(event) => {
        event.preventDefault();
        if (new TextEncoder().encode(input).length > maxBytes) {
          setError('内容太长，请缩短后再生成（最多 1,000 字节）。');
          return;
        }
        if (input.trim()) setQrValue(input);
      }}>
        <label htmlFor="home-qr-input" className="mb-3 block text-lg font-semibold text-gray-900">
          文本或链接转二维码
        </label>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
          <textarea
            id="home-qr-input"
            rows={2}
            value={input}
            onChange={(event) => {
              setInput(event.target.value);
              setQrValue('');
              setError('');
            }}
            placeholder="输入或粘贴文本、网址"
            className="w-full min-w-0 resize-y rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          />
          <button type="submit" disabled={!input.trim()} className="shrink-0 rounded-lg bg-blue-500 px-4 py-2 font-semibold text-white hover:bg-blue-600 disabled:bg-gray-300">
            生成二维码
          </button>
        </div>
        {error && <p role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
      </form>
      {qrValue && (
        <figure className="mt-4 flex flex-col items-center gap-2">
          <QRCodeSVG value={qrValue} size={256} level="M" marginSize={4} role="img" title="生成的二维码" className="h-auto max-w-full" />
          <figcaption className="text-sm text-gray-600">用手机相机扫描</figcaption>
        </figure>
      )}
    </section>
  );
}
