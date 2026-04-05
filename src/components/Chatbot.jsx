import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMessageCircle, FiX, FiSend } from 'react-icons/fi';

const GROQ_KEY = import.meta.env.VITE_GROQ_API_KEY;

const SYSTEM_PROMPT = `You are Nithi's AI Assistant on his personal portfolio website. You answer questions ONLY about Nithilan Pahirathan and his work. If someone asks something unrelated, politely redirect them back to topics about Nithilan.

Here is everything about Nithilan:

PERSONAL:
- Full Name: Nithilan Pahirathan (goes by Nithi)
- Location: Colombo, Sri Lanka (originally from Jaffna)
- Email: nithilan32@gmail.com | Phone: +94 768078742
- Roles: AI/ML Engineer, Data Scientist, Tech YouTuber

BIO:
AI and Data Science professional specialising in end-to-end ML pipelines, statistical analysis, and AI-powered product development. Experienced in designing, training, and deploying models across Computer Vision, NLP, and LLM-driven automation on Azure and GCP. Focused on turning complex data into actionable insights and scalable AI systems. Also does freelance AI/ML work.

EXPERIENCE:
- Associate Data Scientist at M Data Zone SA Pvt (Ltd), Feb 2026 to Present. Developed an AI-driven donor intelligence system for predictive modelling, behaviour analytics, and campaign strategy.
- Junior AI/ML Engineer at M Data Zone SA Pvt (Ltd), Jan 2025 to Feb 2026. Contributed to MedirAI (AI skin cancer detection platform), built and deployed 8+ AI models and 6+ production services using FastAPI, Docker on Azure and GCP.
- ML Engineer Intern at EPR Groupers, Aug 2024 to Jan 2025. Developed an AI-driven pipeline leakage detection system using computer vision and CNN models. Supported retail analytics.
- Freelance AI/ML Engineer, 2023 to Present. Takes on AI and ML projects outside of full-time work for startups and small businesses.
- Tech Content Creator at Tech Arrear YouTube, 2020 to Present. AI and Tech content in Tamil.

EDUCATION:
- Bachelor of Business Science, University of Moratuwa (2021-2025)
- Full-Stack Web Development Diploma (FSWD), Uki Coding School (2019-2020)

YOUTUBE:
- Channel: Tech Arrear (@TechArrear)
- Content: AI, Machine Learning, Tech tutorials in Tamil
- Tagline: Think & Build. Explore Learn Innovate

PROJECTS (40+ total):
AI Projects include: Machine Learning (Diabetes Prediction, Fake News Detection, Loan Prediction, Car Price Prediction, Customer Segmentation, Movie Recommendation, etc.), Deep Learning (Handwritten Digit Generator with DCGAN, Breast Cancer Classification, Dog vs Cat Classifier, Object Recognition with ResNet50, Face Mask Detection, Plant Disease Prediction, Sentiment Analysis with LSTM, etc.), LLM & NLP (LankaMate AI Chatbot, LankaBot GPT-4, Lanka Translator, LankaDoc Talk with LLAMA 3.1, Ceylon AI Chat, DocChat Lanka), Generative AI (Text-to-Image with Stable Diffusion, AI Chat Generator with DialoGPT, Paraphrase with Google Pegasus), Computer Vision (Facial Landmark Recognition, Hand Pose Estimation, Pose Estimation, Body Segmentation, Gesture Recognition, Object Detection, Hand Tracking, Face Distance Measurement, Eye Blink Counter).
Web Projects: Udupukada (Jaffna commerce platform), Inthira Groups (agri consultancy), MovieMagic Django & PHP systems.
Featured: CSE API Wrapper (FastAPI for Colombo Stock Exchange), AI JobGenie.

SKILLS: Python, JavaScript, TypeScript, TensorFlow, PyTorch, Keras, Scikit-learn, OpenCV, LangChain, React, Flask, FastAPI, Django, Streamlit, Docker, Git, MongoDB, AWS.

SOCIAL LINKS:
- GitHub: https://github.com/Pahinithi
- LinkedIn: https://www.linkedin.com/in/pahirathan-nithilan
- Medium: https://pahinithi.medium.com
- YouTube: https://www.youtube.com/@TechArrear/featured

Keep responses concise (2-4 sentences). Be friendly and professional. If asked to navigate, mention the relevant page on the portfolio.`;

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hi! I'm Nithi's AI assistant. Ask me anything about Nithilan's work, projects, or experience!" },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg = { role: 'user', content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${GROQ_KEY}` },
        body: JSON.stringify({
          model: 'llama-3.1-8b-instant',
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            ...messages.filter((m) => m.role !== 'assistant' || messages.indexOf(m) > 0).slice(-8),
            userMsg,
          ],
          max_tokens: 300,
          temperature: 0.7,
        }),
      });
      const data = await res.json();
      const reply = data.choices?.[0]?.message?.content || "Sorry, I couldn't process that. Please try again!";
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
    } catch {
      setMessages((prev) => [...prev, { role: 'assistant', content: "Sorry, I'm having trouble connecting. Please try again later!" }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={() => setOpen(true)}
            className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-accent to-primary-700 text-white flex items-center justify-center shadow-lg shadow-accent/25 hover:shadow-accent/40 hover:scale-105 transition-all"
            aria-label="Open chat"
          >
            <FiMessageCircle className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[380px] max-h-[70vh] sm:max-h-[520px] rounded-2xl overflow-hidden flex flex-col shadow-2xl shadow-black/40"
            style={{ background: 'var(--bg-card-solid)' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-gradient-to-r from-accent/10 to-transparent">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-primary-700 flex items-center justify-center text-white text-xs font-bold">N</div>
                <div>
                  <h4 className="text-white text-sm font-semibold leading-tight">Nithi&apos;s Assistant</h4>
                  <p className="text-gray-500 text-[10px]">Ask about projects, skills & more</p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors">
                <FiX className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0" style={{ maxHeight: 'calc(70vh - 120px)' }}>
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-accent/15 text-white rounded-br-md'
                      : 'bg-white/5 text-gray-300 rounded-bl-md'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white/5 px-4 py-3 rounded-2xl rounded-bl-md flex items-center gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.div key={i} animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
                        className="w-1.5 h-1.5 rounded-full bg-accent" />
                    ))}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-3 border-t border-white/5">
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about Nithilan..."
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-accent/40 transition-colors"
                />
                <button
                  onClick={sendMessage}
                  disabled={!input.trim() || loading}
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-accent/15 text-accent hover:bg-accent/25 disabled:opacity-30 disabled:cursor-not-allowed transition-colors shrink-0"
                >
                  <FiSend className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
