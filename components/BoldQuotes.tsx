import React from 'react';

const BoldQuotes: React.FC<{ text: string }> = ({ text }) => {
    if (!text) return null;
    // Regex to split by text within double or single quotes, keeping the delimiters
    const parts = text.split(/(".*?"|'.*?')/g);

    return (
        <>
            {parts.map((part, i) => {
                if ((part.startsWith('"') && part.endsWith('"')) || (part.startsWith("'") && part.endsWith("'"))) {
                    // Remove the quotes and make the content bold
                    return <strong key={i}>{part.slice(1, -1)}</strong>;
                }
                return part; // Return the non-quoted text as is
            })}
        </>
    );
};

export default BoldQuotes;
