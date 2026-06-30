import React from 'react';
import HTMLContentType from './contentType/lesson/htmlContentType';
import TestContent from './contentType/test/testContent';
import LexicalContentType from './contentType/lesson/lexicalContentType';

const ContentBody = ({ htmlContent, contentType }) => {

    return (
        <div className='p-5 '>
            {
                contentType === "textLesson"
                    ?
                    // <HTMLContentType htmlContent={htmlContent}/>
                    <LexicalContentType/>
                    :
                    contentType === "test"
                        ?
                        <TestContent/>
                        :
                        <></>
            }
        </div>
    );
};

export default ContentBody;