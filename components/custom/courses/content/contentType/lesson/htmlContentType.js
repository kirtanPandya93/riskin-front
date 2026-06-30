import React from 'react';
import DOMPurify from 'dompurify';

const HTMLContentType = ({ htmlContent }) => {
    const sanitizedHtml = DOMPurify.sanitize(htmlContent);

    return (
        <div className='py-[30px] overflow-y-scroll'>
            <div dangerouslySetInnerHTML={{ __html: sanitizedHtml }} />
        </div>
    );
};

export default HTMLContentType;