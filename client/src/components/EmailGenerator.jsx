import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { Send, Wand2, Bold, Italic, Highlighter, Copy, Check, Loader2, Mail } from 'lucide-react';
import ModelSelector, { cn } from './ModelSelector';
import { motion, AnimatePresence } from 'framer-motion';

const EmailGenerator = () => {
    const [formData, setFormData] = useState({
        recipient: '',
        context: '',
        tone: 'Professional'
    });
    const [model, setModel] = useState('');
    const [generatedEmail, setGeneratedEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [copied, setCopied] = useState(false);

    // Formatting tools
    const outputRef = useRef(null);

    const handleGenerate = async () => {
        if (!formData.recipient || !formData.context) return;

        setLoading(true);
        setGeneratedEmail('');

        try {
            // Use fetch for streaming support
            const response = await fetch('/api/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...formData, model })
            });

            if (!response.body) return;

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let accumulatedText = '';

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                const chunk = decoder.decode(value, { stream: true });
                const lines = chunk.split('\n').filter(line => line.trim() !== '');

                for (const line of lines) {
                    try {
                        const json = JSON.parse(line);
                        if (json.response) {
                            accumulatedText += json.response;
                            setGeneratedEmail(prev => (prev + json.response).replace(/\n/g, '<br/>'));
                        }
                        if (json.done) {
                            setLoading(false);
                        }
                    } catch (e) {
                        console.log('Partial chunk received');
                    }
                }
            }

        } catch (err) {
            console.error(err);
            setGeneratedEmail("Error generating email. Please ensure Ollama is running.");
            setLoading(false);
        }
    };

    const handleMailTo = () => {
        if (!outputRef.current) return;
        const body = outputRef.current.innerText;
        // Try to extract subject if it exists in the text
        const subjectLine = body.match(/Subject: (.*)/)?.[1] || "Generated Email Draft";
        const cleanBody = body.replace(/Subject: .*\n/, '');

        const mailtoLink = `mailto:?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(cleanBody)}`;
        window.location.href = mailtoLink;
    };

    const execCommand = (command, value = null) => {
        document.execCommand(command, false, value);
        if (outputRef.current) {
            outputRef.current.focus();
        }
    };

    const handleCopy = () => {
        if (!outputRef.current) return;
        navigator.clipboard.writeText(outputRef.current.innerText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="w-full max-w-7xl mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
            {/* Input Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
            >
                <div className="bg-card/40 backdrop-blur-2xl border border-white/10 p-8 rounded-3xl shadow-2xl ring-1 ring-white/5">
                    <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-white">
                        <div className="p-2 bg-purple-500/20 rounded-lg">
                            <Wand2 className="w-6 h-6 text-purple-400" />
                        </div>
                        Email Configuration
                    </h2>

                    <div className="space-y-6">
                        <ModelSelector selectedModel={model} onSelect={setModel} />

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-purple-200/80 ml-1">Recipient</label>
                            <input
                                type="text"
                                className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-base text-white focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 outline-none transition-all placeholder:text-white/20 hover:bg-black/30"
                                placeholder="e.g. Hiring Manager, Sarah from HR"
                                value={formData.recipient}
                                onChange={e => setFormData({ ...formData, recipient: e.target.value })}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-purple-200/80 ml-1">Context & Details</label>
                            <textarea
                                className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-base text-white focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 outline-none transition-all min-h-[160px] placeholder:text-white/20 resize-y hover:bg-black/30 leading-relaxed"
                                placeholder="Describe the purpose of the email. Include key points you want to cover..."
                                value={formData.context}
                                onChange={e => setFormData({ ...formData, context: e.target.value })}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-purple-200/80 ml-1">Tone</label>
                            <div className="grid grid-cols-3 gap-3">
                                {['Professional', 'Friendly', 'Urgent'].map(t => (
                                    <button
                                        key={t}
                                        onClick={() => setFormData({ ...formData, tone: t })}
                                        className={cn(
                                            "py-3 px-4 rounded-xl text-sm font-medium border transition-all duration-200",
                                            formData.tone === t
                                                ? "bg-gradient-to-br from-purple-600/80 to-blue-600/80 border-white/20 text-white shadow-lg shadow-purple-500/20 scale-[1.02]"
                                                : "bg-black/20 border-white/5 hover:bg-white/5 text-muted-foreground hover:text-white"
                                        )}
                                    >
                                        {t}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <button
                            onClick={handleGenerate}
                            disabled={loading && generatedEmail.length === 0}
                            className="w-full mt-6 bg-white text-black hover:bg-purple-50 font-bold py-4 rounded-xl shadow-[0_0_20px_-5px_rgba(255,255,255,0.3)] transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-[0.98] hover:shadow-[0_0_30px_-5px_rgba(255,255,255,0.4)]"
                        >
                            {loading && generatedEmail.length === 0 ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Drafting Email...
                                </>
                            ) : (
                                <>
                                    <Send className="w-5 h-5" />
                                    Generate Draft
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </motion.div>

            {/* Output Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="flex flex-col h-full"
            >
                <div className="bg-card/40 backdrop-blur-2xl border border-white/10 p-1 rounded-3xl shadow-2xl h-full flex flex-col overflow-hidden ring-1 ring-white/5 min-h-[500px]">
                    {/* Toolbar */}
                    <div className="flex items-center justify-between p-4 border-b border-white/5 bg-black/20">
                        <div className="flex items-center gap-2 p-1 bg-black/20 rounded-lg border border-white/5">
                            <ToolbarBtn onClick={() => execCommand('bold')} icon={Bold} label="Bold" />
                            <ToolbarBtn onClick={() => execCommand('italic')} icon={Italic} label="Italic" />
                            <ToolbarBtn onClick={() => execCommand('hiliteColor', '#a855f7')} icon={Highlighter} label="Highlight" />
                        </div>
                        <div className="flex items-center gap-3">
                            <button
                                onClick={handleMailTo}
                                className="flex items-center gap-2 px-4 py-1.5 text-xs font-semibold bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/50 rounded-lg text-purple-200 transition-colors shadow-sm hover:shadow-purple-500/10"
                            >
                                <Mail className="w-3.5 h-3.5" />
                                Open Mail App
                            </button>
                            <button
                                onClick={handleCopy}
                                className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium bg-white/5 hover:bg-white/10 border border-white/5 rounded-lg text-purple-100 transition-colors"
                            >
                                {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                                {copied ? 'Copied' : 'Copy'}
                            </button>
                        </div>
                    </div>

                    {/* Editor Area */}
                    <div className="flex-1 p-8 relative overflow-hidden bg-black/10">
                        {loading && (
                            <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-sm z-10 transition-all pointer-events-none">
                                <div className="text-center">
                                    <div className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-400 rounded-full animate-spin mx-auto mb-6 shadow-xl shadow-purple-500/10"></div>
                                    <p className="text-lg font-medium text-white animate-pulse">Thinking...</p>
                                </div>
                            </div>
                        )}

                        <div
                            ref={outputRef}
                            contentEditable
                            suppressContentEditableWarning
                            className="w-full h-full outline-none text-white/90 leading-relaxed font-light text-lg overflow-y-auto whitespace-pre-wrap"
                            dangerouslySetInnerHTML={{ __html: generatedEmail }}
                            data-placeholder="Your generated email will appear here..."
                        />
                        {!generatedEmail && !loading && (
                            <div className="absolute inset-0 p-8 pointer-events-none text-white/10 text-3xl font-bold flex flex-col items-center justify-center gap-4 text-center">
                                <Wand2 className="w-16 h-16 opacity-20" />
                                <div>Ready to generate</div>
                            </div>
                        )}
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

const ToolbarBtn = ({ onClick, icon: Icon, label }) => (
    <button
        onClick={onClick}
        className="p-2 hover:bg-white/10 rounded-md text-white/50 hover:text-white transition-all active:scale-95"
        title={label}
        type="button"
    >
        <Icon className="w-4 h-4" />
    </button>
);

export default EmailGenerator;
