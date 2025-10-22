import React, { useState } from 'react';
import { User } from 'lucide-react';

const ImageWithFallback = ({ src, alt, className, fallbackIcon: FallbackIcon = User, ...props }) => {
    const [imageError, setImageError] = useState(false);
    const [imageLoading, setImageLoading] = useState(true);

    const handleImageError = () => {
        setImageError(true);
        setImageLoading(false);
    };

    const handleImageLoad = () => {
        setImageLoading(false);
    };

    if (imageError || !src) {
        return (
            <div className={`bg-gray-200 dark:bg-gray-700 flex items-center justify-center ${className}`} {...props}>
                <FallbackIcon className="w-8 h-8 text-gray-400 dark:text-gray-500" />
            </div>
        );
    }

    return (
        <div className={`relative ${className}`} {...props}>
            {imageLoading && (
                <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-cn-orange"></div>
                </div>
            )}
            <img
                src={src}
                alt={alt}
                onError={handleImageError}
                onLoad={handleImageLoad}
                className={`w-full h-full object-cover ${imageLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}
            />
        </div>
    );
};

export default ImageWithFallback;
