/**
 * Docusaurus Root Theme Wrapper
 * Adds the ChatBot component to all pages
 */

import React from 'react';
import { ChatBot } from '../components/ChatBot';

// Default export wraps all pages
export default function Root({ children }) {
    return (
        <>
            {children}
            <ChatBot
                apiUrl="https://hamzaaaah-deploy-rag-chatbot.hf.space"
                title="Ask about this book"
                placeholder="Type your question..."
            />
        </>
    );
}
