import React, { type ReactNode } from 'react';

interface GalleryProps {
    text:string
    
}

export const Gallery: React.FC = () => {
    return (
        <p className= "p-[10px] w-full text-center m-[10px] rounded-[20px] border-1 border-gray-300 shadow-lg cursor-pointer">
            this is gallery
        </p>
    );
};


