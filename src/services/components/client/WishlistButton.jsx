import React, { useState } from 'react';
import { useWishlist } from '../../contexts/WishlistContext';
import { useNavigate } from 'react-router-dom';

const WishlistButton = ({ productId, size = 'md', className = '' }) => {
    const { isInWishlist, toggleWishlist } = useWishlist();
    const navigate = useNavigate();
    const [isAnimating, setIsAnimating] = useState(false);

    const inWishlist = isInWishlist(productId);

    const handleClick = async (e) => {
        e.preventDefault();
        e.stopPropagation();

        setIsAnimating(true);
        const result = await toggleWishlist(productId);

        if (result.needsLogin) {
            navigate('/login');
            return;
        }

        setTimeout(() => setIsAnimating(false), 300);
    };

    const sizeClasses = {
        sm: 'w-6 h-6 p-1',
        md: 'w-8 h-8 p-1.5',
        lg: 'w-10 h-10 p-2'
    };

    return (
        <button
            onClick={handleClick}
            className={`
                ${sizeClasses[size]}
                rounded-full transition-all duration-300 
                ${inWishlist
                    ? 'bg-red-500 text-white shadow-lg'
                    : 'bg-white/80 text-gray-400 hover:text-red-500 hover:bg-white shadow-md'
                }
                ${isAnimating ? 'scale-125' : 'scale-100'}
                ${className}
            `}
            title={inWishlist ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        >
            <svg
                className="w-full h-full"
                fill={inWishlist ? 'currentColor' : 'none'}
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={inWishlist ? 0 : 2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
            </svg>
        </button>
    );
};

export default WishlistButton;
