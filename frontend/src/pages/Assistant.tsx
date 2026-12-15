import React, { useState } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { Send, Sparkles, TrendingUp, IndianRupee, Calendar, Users } from 'lucide-react';
import { Button } from '../components/common/Button';

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const suggestedQuestions = [
  { icon: <TrendingUp size={16} />, text: "What are my top selling days?" },
  { icon: <IndianRupee size={16} />, text: "Show me revenue trends for this month" },
  { icon: <Calendar size={16} />, text: "Compare weekday vs weekend sales" },
  { icon: <Users size={16} />, text: "What's my average transaction value?" },
];

export const Assistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: "Hello! I'm your AI Business Assistant. I can help you understand your sales data, identify trends, and answer questions about your business. What would you like to know?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: getAIResponse(input),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const getAIResponse = (question: string): string => {
    const q = question.toLowerCase();
    
    if (q.includes('top selling') || q.includes('best day')) {
      return "Based on your transaction data, Friday is your strongest sales day with an average of ₹22,000 in daily revenue. Weekends also perform well, with Saturday showing 40% higher sales than weekdays. Monday tends to be your slowest day.";
    }
    
    if (q.includes('revenue') || q.includes('sales trend')) {
      return "Your revenue has shown positive growth over the last 30 days. Total sales reached ₹5,42,890, which is 12.5% higher than the previous period. The trend shows steady growth with peaks during weekends.";
    }
    
    if (q.includes('weekday') || q.includes('weekend')) {
      return "Weekend sales significantly outperform weekdays. Weekend average: ₹25,000/day vs Weekday average: ₹15,000/day. This represents a 67% increase. Consider running special promotions on weekdays to boost those numbers.";
    }
    
    if (q.includes('average') || q.includes('transaction value')) {
      return "Your average transaction value is ₹351, which has increased by 3.8% from the last period. UPI transactions average ₹320, while card payments average ₹450. This suggests customers making larger purchases prefer card payments.";
    }
    
    return "I understand your question. In a full implementation, I would analyze your actual transaction data using AI to provide specific insights. For now, I'm working with demo data. Try asking about sales trends, top days, or transaction patterns!";
  };

  const handleSuggestionClick = (question: string) => {
    setInput(question);
  };

  return (
    <MainLayout title="AI Business Assistant" subtitle="Get instant answers about your business">
      <div className="max-w-5xl mx-auto">
        {/* Info Banner */}
        <div className="bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 rounded-xl p-4 mb-6 flex items-start space-x-3">
          <Sparkles size={20} className="text-paytm-blue mt-0.5" />
          <div>
            <h3 className="font-semibold text-paytm-navy dark:text-dark-text mb-1">AI-Powered Business Intelligence</h3>
            <p className="text-sm text-paytm-text/70 dark:text-dark-text-secondary">
              Ask me anything about your sales, transactions, trends, or customer behavior. I analyze your data to provide actionable insights.
            </p>
          </div>
        </div>

        {/* Chat Container */}
        <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border overflow-hidden">
          {/* Messages */}
          <div className="h-[500px] overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-4 ${
                    message.type === 'user'
                      ? 'bg-paytm-blue text-white'
                      : 'bg-paytm-light-bg dark:bg-dark-bg text-paytm-text dark:text-dark-text'
                  }`}
                >
                  {message.type === 'assistant' && (
                    <div className="flex items-center space-x-2 mb-2">
                      <Sparkles size={16} className="text-paytm-blue" />
                      <span className="text-xs font-semibold text-paytm-blue">AI Assistant</span>
                    </div>
                  )}
                  <p className="text-sm leading-relaxed">{message.content}</p>
                  <p className={`text-xs mt-2 ${message.type === 'user' ? 'text-white/70' : 'text-paytm-text/50 dark:text-dark-text-secondary'}`}>
                    {message.timestamp.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="max-w-[80%] rounded-lg p-4 bg-paytm-light-bg dark:bg-dark-bg">
                  <div className="flex items-center space-x-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-paytm-blue rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2 h-2 bg-paytm-blue rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-2 h-2 bg-paytm-blue rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                    <span className="text-xs text-paytm-text/60 dark:text-dark-text-secondary">AI is thinking...</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="border-t border-paytm-border dark:border-dark-border p-4">
            {/* Suggested Questions */}
            {messages.length === 1 && (
              <div className="mb-4">
                <p className="text-xs text-paytm-text/60 dark:text-dark-text-secondary mb-2">Suggested questions:</p>
                <div className="flex flex-wrap gap-2">
                  {suggestedQuestions.map((q, i) => (
                    <button
                      key={i}
                      onClick={() => handleSuggestionClick(q.text)}
                      className="flex items-center space-x-2 px-3 py-2 bg-paytm-light-bg dark:bg-dark-bg rounded-lg text-sm text-paytm-text dark:text-dark-text hover:bg-paytm-blue/10 transition-colors"
                    >
                      {q.icon}
                      <span>{q.text}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="flex items-center space-x-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask me about your business..."
                className="flex-1 px-4 py-3 bg-white dark:bg-dark-bg text-paytm-text dark:text-dark-text border border-paytm-border dark:border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-paytm-blue/20 focus:border-paytm-blue text-sm"
              />
              <Button onClick={handleSend} icon={<Send size={16} />}>
                Send
              </Button>
            </div>
          </div>
        </div>

        {/* Demo Note */}
        <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 rounded-lg">
          <p className="text-xs text-amber-800 dark:text-amber-300">
            <strong>Demo Mode:</strong> This is a simulated AI assistant. In production, it will use Gemini API to analyze your actual transaction data and provide real insights.
          </p>
        </div>
      </div>
    </MainLayout>
  );
};
