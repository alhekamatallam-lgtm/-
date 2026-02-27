import React from 'react';

const Logo: React.FC<{ className?: string; variant?: 'square' | 'horizontal' }> = ({ className = "h-16 w-16", variant = 'square' }) => {
    const logoUrl = "https://i.ibb.co/s9Dg0rLv/2908cb23-1.png";

    return (
        <div className={`${className} flex items-center justify-center overflow-hidden`}>
            <img 
                src={logoUrl} 
                alt="القصير والتركي للمحاماة" 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
            />
        </div>
    );
};

export default Logo;
