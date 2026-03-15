"use client";

import Script from 'next/script';
import { useEffect } from 'react';

export default function AdBanner() {
    // We use a useEffect to push to adsbygoogle array,
    // which is a common pattern for SPAs.
    useEffect(() => {
        try {
            // @ts-ignore
            (window.adsbygoogle = window.adsbygoogle || []).push({});
        } catch (err) {
            console.error(err);
        }
    }, []);

    return (
        <div className="w-full text-center" key={Math.random()}>
            <Script
                async
                src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-xxxxxxxxxxxxxxxx"
                crossOrigin="anonymous"
                strategy="lazyOnload"
            />
            <ins
                className="adsbygoogle"
                style={{ display: 'block' }}
                data-ad-client="ca-pub-xxxxxxxxxxxxxxxx" // Replace with your client ID
                data-ad-slot="xxxxxxxxxx"             // Replace with your ad slot ID
                data-ad-format="auto"
                data-full-width-responsive="true"
            ></ins>
        </div>
    );
}
