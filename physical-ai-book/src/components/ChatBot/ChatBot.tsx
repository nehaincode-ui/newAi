import React, { useState, useRef, useEffect } from 'react';
import styles from './ChatBot.module.css';

interface Message {
    role: 'user' | 'assistant';
    content: string;
    isStreaming?: boolean;
}

interface ChatBotProps {
    apiUrl?: string;
    title?: string;
    placeholder?: string;
}

/**
 * Simple Markdown renderer for chat messages
 * Handles: headers, bold, italic, code blocks, inline code, lists, links
 */
function renderMarkdown(text: string): JSX.Element {
    if (!text) return <></>;

    // Clean up the text - remove [DONE] markers
    let cleaned = text.replace(/\[DONE\]/g, '').trim();

    // Split by code blocks first
    const parts = cleaned.split(/(```[\s\S]*?```)/g);

    const elements: JSX.Element[] = parts.map((part, partIdx) => {
        // Code block
        if (part.startsWith('```')) {
            const match = part.match(/```(\w+)?\n?([\s\S]*?)```/);
            if (match) {
                const [, lang, code] = match;
                return (
                    <pre key={partIdx} className={styles.codeBlock}>
                        {lang && <span className={styles.codeLang}>{lang}</span>}
                        <code>{code.trim()}</code>
                    </pre>
                );
            }
        }

        // Regular text - process line by line
        const lines = part.split('\n');
        const processedLines = lines.map((line, lineIdx) => {
            // Headers
            if (line.startsWith('### ')) {
                return <h4 key={lineIdx} className={styles.mdH3}>{processInline(line.slice(4))}</h4>;
            }
            if (line.startsWith('## ')) {
                return <h3 key={lineIdx} className={styles.mdH2}>{processInline(line.slice(3))}</h3>;
            }
            if (line.startsWith('# ')) {
                return <h2 key={lineIdx} className={styles.mdH1}>{processInline(line.slice(2))}</h2>;
            }

            // Numbered lists
            const numberedMatch = line.match(/^(\d+)\.\s+(.*)$/);
            if (numberedMatch) {
                return (
                    <div key={lineIdx} className={styles.listItem}>
                        <span className={styles.listNumber}>{numberedMatch[1]}.</span>
                        <span>{processInline(numberedMatch[2])}</span>
                    </div>
                );
            }

            // Bullet lists
            if (line.startsWith('* ') || line.startsWith('- ')) {
                return (
                    <div key={lineIdx} className={styles.listItem}>
                        <span className={styles.bullet}>•</span>
                        <span>{processInline(line.slice(2))}</span>
                    </div>
                );
            }

            // Empty line = paragraph break
            if (line.trim() === '') {
                return <div key={lineIdx} className={styles.paragraphBreak} />;
            }

            // Regular paragraph
            return <p key={lineIdx} className={styles.paragraph}>{processInline(line)}</p>;
        });

        return <React.Fragment key={partIdx}>{processedLines}</React.Fragment>;
    });

    return <>{elements}</>;
}

/**
 * Process inline markdown: bold, italic, code, links
 */
function processInline(text: string): React.ReactNode {
    if (!text) return text;

    // Process inline elements
    const parts: React.ReactNode[] = [];
    let remaining = text;
    let key = 0;

    while (remaining.length > 0) {
        // Inline code `code`
        const codeMatch = remaining.match(/^(.*?)`([^`]+)`(.*)$/);
        if (codeMatch) {
            if (codeMatch[1]) parts.push(processInline(codeMatch[1]));
            parts.push(<code key={key++} className={styles.inlineCode}>{codeMatch[2]}</code>);
            remaining = codeMatch[3];
            continue;
        }

        // Bold **text**
        const boldMatch = remaining.match(/^(.*?)\*\*([^*]+)\*\*(.*)$/);
        if (boldMatch) {
            if (boldMatch[1]) parts.push(processInline(boldMatch[1]));
            parts.push(<strong key={key++}>{boldMatch[2]}</strong>);
            remaining = boldMatch[3];
            continue;
        }

        // Italic *text* (but not **)
        const italicMatch = remaining.match(/^(.*?)(?<!\*)\*([^*]+)\*(?!\*)(.*)$/);
        if (italicMatch) {
            if (italicMatch[1]) parts.push(processInline(italicMatch[1]));
            parts.push(<em key={key++}>{italicMatch[2]}</em>);
            remaining = italicMatch[3];
            continue;
        }

        // No more matches, add remaining text
        parts.push(remaining);
        break;
    }

    return parts.length === 1 ? parts[0] : <>{parts}</>;
}

/**
 * ChatBot Component for RAG-based Q&A
 * Production-ready with markdown rendering and polished UI
 */
export default function ChatBot({
    apiUrl = 'https://hamzaaaah-deploy-rag-chatbot.hf.space',
    title = 'Ask about this book',
    placeholder = 'Type your question...'
}: ChatBotProps): JSX.Element {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isStreaming, setIsStreaming] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    /**
     * Send message using streaming SSE
     */
    const sendMessageStreaming = async (query: string) => {
        setIsStreaming(true);

        // Add user message
        const userMessage: Message = { role: 'user', content: query };
        setMessages(prev => [...prev, userMessage]);

        // Add empty assistant message for streaming
        const assistantMessage: Message = { role: 'assistant', content: '', isStreaming: true };
        setMessages(prev => [...prev, assistantMessage]);

        try {
            const response = await fetch(`${apiUrl}/api/chat/stream`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    query,
                    chat_history: messages.slice(-6),
                    top_k: 5
                })
            });

            if (!response.ok) throw new Error('Failed to get response');

            const reader = response.body?.getReader();
            const decoder = new TextDecoder();

            if (!reader) throw new Error('No reader available');

            let buffer = '';

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                buffer += decoder.decode(value, { stream: true });

                // Process SSE events
                const lines = buffer.split('\n');
                buffer = lines.pop() || '';

                for (const line of lines) {
                    if (line.startsWith('data: ')) {
                        const data = line.slice(6);
                        if (data === '[DONE]') continue;

                        // Update the last message with new content
                        setMessages(prev => {
                            const updated = [...prev];
                            const lastIdx = updated.length - 1;
                            if (lastIdx >= 0 && updated[lastIdx].role === 'assistant') {
                                updated[lastIdx] = {
                                    ...updated[lastIdx],
                                    content: updated[lastIdx].content + data
                                };
                            }
                            return updated;
                        });
                    }
                }
            }

            // Mark streaming complete
            setMessages(prev => {
                const updated = [...prev];
                const lastIdx = updated.length - 1;
                if (lastIdx >= 0) {
                    updated[lastIdx] = { ...updated[lastIdx], isStreaming: false };
                }
                return updated;
            });

        } catch (error) {
            console.error('Streaming error:', error);
            // Fallback to non-streaming
            await sendMessageNonStreaming(query, true);
        } finally {
            setIsStreaming(false);
        }
    };

    /**
     * Send message using non-streaming API
     */
    const sendMessageNonStreaming = async (query: string, isRetry = false) => {
        if (!isRetry) {
            const userMessage: Message = { role: 'user', content: query };
            setMessages(prev => [...prev, userMessage]);
        }

        setIsLoading(true);

        try {
            const response = await fetch(`${apiUrl}/api/chat`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    query,
                    chat_history: messages.slice(-6),
                    top_k: 5
                })
            });

            if (!response.ok) throw new Error('Failed to get response');

            const data = await response.json();

            const assistantMessage: Message = {
                role: 'assistant',
                content: data.answer
            };

            if (isRetry) {
                setMessages(prev => {
                    const updated = [...prev];
                    updated[updated.length - 1] = assistantMessage;
                    return updated;
                });
            } else {
                setMessages(prev => [...prev, assistantMessage]);
            }
        } catch (error) {
            console.error('Chat error:', error);
            const errorMessage: Message = {
                role: 'assistant',
                content: '⚠️ Sorry, I encountered an error. Please try again.'
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading || isStreaming) return;

        const query = input.trim();
        setInput('');

        await sendMessageStreaming(query);
    };

    return (
        <div className={styles.chatbotContainer}>
            {/* Toggle Button */}
            <button
                className={styles.toggleButton}
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? 'Close chat' : 'Open chat'}
            >
                {isOpen ? '✕' : '💬'}
            </button>

            {/* Chat Window */}
            {isOpen && (
                <div className={styles.chatWindow}>
                    {/* Header */}
                    <div className={styles.header}>
                        <span className={styles.headerIcon}>📚</span>
                        <span className={styles.headerTitle}>{title}</span>
                        <span className={styles.headerBadge}>AI</span>
                    </div>

                    {/* Messages */}
                    <div className={styles.messagesContainer}>
                        {messages.length === 0 && (
                            <div className={styles.welcomeMessage}>
                                <div className={styles.welcomeIcon}>🤖</div>
                                <h3>Hello! I'm your book assistant</h3>
                                <p>Ask me anything about the Physical AI & Humanoid Robotics course.</p>
                                <div className={styles.suggestionChips}>
                                    <button onClick={() => setInput('What is this course about?')}>
                                        What is this course about?
                                    </button>
                                    <button onClick={() => setInput('Tell me about Week 2')}>
                                        Tell me about Week 2
                                    </button>
                                </div>
                            </div>
                        )}

                        {messages.map((msg, idx) => (
                            <div
                                key={idx}
                                className={`${styles.message} ${msg.role === 'user' ? styles.userMessage : styles.assistantMessage
                                    }`}
                            >
                                {msg.role === 'assistant' && (
                                    <div className={styles.avatarBot}>🤖</div>
                                )}
                                <div className={styles.messageContent}>
                                    {msg.role === 'user' ? (
                                        msg.content
                                    ) : msg.content ? (
                                        renderMarkdown(msg.content)
                                    ) : msg.isStreaming ? (
                                        <div className={styles.typingIndicator}>
                                            <span className={styles.typingText}>Thinking</span>
                                            <span className={styles.typingDots}>
                                                <span>.</span><span>.</span><span>.</span>
                                            </span>
                                        </div>
                                    ) : null}
                                </div>
                            </div>
                        ))}

                        {isLoading && (
                            <div className={`${styles.message} ${styles.assistantMessage}`}>
                                <div className={styles.avatarBot}>🤖</div>
                                <div className={styles.messageContent}>
                                    <div className={styles.typingIndicator}>
                                        <span className={styles.typingText}>Thinking</span>
                                        <span className={styles.typingDots}>
                                            <span>.</span><span>.</span><span>.</span>
                                        </span>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Form */}
                    <form className={styles.inputForm} onSubmit={handleSubmit}>
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder={placeholder}
                            disabled={isLoading || isStreaming}
                            className={styles.input}
                        />
                        <button
                            type="submit"
                            disabled={!input.trim() || isLoading || isStreaming}
                            className={styles.sendButton}
                        >
                            {isLoading || isStreaming ? (
                                <span className={styles.spinner}></span>
                            ) : (
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M22 2L11 13M22 2L15 22L11 13M11 13L2 9L22 2" />
                                </svg>
                            )}
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
}
