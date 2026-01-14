import React, { useState, useEffect, useRef } from 'react';

const OptimizedImage = ({
    src,
    alt,
    className = "",
    placeholderColor = "bg-gray-100",
    objectFit = "object-cover",
    aspectRatio = "aspect-square"
}) => {
    const [isLoaded, setIsLoaded] = useState(false);
    const [error, setError] = useState(false);
    const imgRef = useRef(null);

    // Fonction pour corriger l'URL de l'image (Backend Laravel vs Frontend Vite)
    const getImageUrl = (url) => {
        if (!url) return '';
        if (url.startsWith('http') || url.startsWith('data:')) return url;

        // Si l'image vient du stockage Laravel (/storage/...)
        if (url.startsWith('/storage')) {
            // URL de base du backend (sans /api/v1)
            const backendUrl = 'http://localhost:8000';
            return `${backendUrl}${url}`;
        }

        return url;
    };

    const finalSrc = getImageUrl(src);

    useEffect(() => {
        // Reset state if src changes
        setIsLoaded(false);
        setError(false);
    }, [src]);

    // ... (rest of logic uses finalSrc instead of src)

    const handleLoad = () => {
        setIsLoaded(true);
    };

    const handleError = () => {
        setError(true);
        setIsLoaded(true);
    };

    return (
        <div className={`relative overflow-hidden ${aspectRatio} ${placeholderColor} ${className}`}>
            {/* Shimmer Effect while loading */}
            {!isLoaded && !error && (
                <div className="absolute inset-0 z-10">
                    <div className="w-full h-full animate-pulse bg-gradient-to-r from-transparent via-white/20 to-transparent bg-[length:200%_100%]"></div>
                </div>
            )}

            {/* Error Fallback */}
            {
                error ? (
                    <div className="absolute inset-0 flex items-center justify-center bg-gray-50 text-gray-300">
                        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                    </div>
                ) : (
                    <img
                        ref={imgRef}
                        src={finalSrc}
                        alt={alt || "Produit Maison d'Or"}
                        loading="lazy"
                        onLoad={handleLoad}
                        onError={handleError}
                        className={`
                        w-full h-full ${objectFit} transition-all duration-700 ease-in-out
                        ${isLoaded ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-105 blur-sm'}
                    `}
                    />
                )
            }
        </div >
    );
};

export default OptimizedImage;
