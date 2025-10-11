import { BOT_ZIGZAG_URL, INDEX_SENTIMENT_URL } from "env";
import { t } from "i18next";
import Layout from "Layout";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";

const ToolFrame: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [theme, setTheme] = useState<string>('light');
    const iframeRef = useRef<HTMLIFrameElement>(null);

    const iframeSrc = id === "283" ? BOT_ZIGZAG_URL : null;

    useEffect(() => {

        const authToken = localStorage.getItem('token');

        const htmlTag = document.documentElement;
        const initialTheme = htmlTag.classList.contains('theme-dark') ? 'dark' : 'light';
        setTheme(initialTheme);

        const language = localStorage.getItem('i18nextLng');

        const handleMessage = (event: MessageEvent) => {
            if (event.origin !== iframeSrc) return;
            if (event.data.type === 'requestConfig' && authToken && iframeRef.current) {
                iframeRef.current.contentWindow?.postMessage(
                    {
                        type: 'config',
                        token: authToken,
                        theme: initialTheme,
                        language: language || 'en',
                    },
                    iframeSrc
                );
            }
        };

        const observer = new MutationObserver(() => {
            const currentTheme = htmlTag.classList.contains('theme-dark') ? 'dark' : 'light';
            if (currentTheme !== theme) {
                setTheme(currentTheme);
                if (iframeRef.current && authToken && iframeSrc) {
                    iframeRef.current.contentWindow?.postMessage(
                        {
                            type: 'config',
                            token: authToken,
                            theme: currentTheme,
                            language: language || 'en',
                        },
                        iframeSrc
                    );
                }
            }
        });

        observer.observe(htmlTag, { attributes: true, attributeFilter: ['class'] });

        window.addEventListener('message', handleMessage);

        // Cleanup
        return () => {
            window.removeEventListener('message', handleMessage);
            observer.disconnect();
        };
    }, [theme]);

    return (
        <Layout>
            {iframeSrc ? (
                <iframe
                    src={iframeSrc}
                    className="w-full h-full"
                    title="Bot Tool"
                />
            ) : (
                <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-semibold text-gray-600 mb-2">⚠️</div>
                    <h3 className="text-lg font-medium text-gray-800 mb-2">{t('store_warning_tool_title')}</h3>
                    <p className="text-gray-500">{t('store_warning_tool')}</p>
                </div>
            )}
        </Layout>
    )
}

export default ToolFrame