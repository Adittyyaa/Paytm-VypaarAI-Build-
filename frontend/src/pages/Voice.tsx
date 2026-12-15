import React, { useState } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { Mic, MicOff, Volume2, VolumeX, Languages } from 'lucide-react';

export const Voice: React.FC = () => {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [language, setLanguage] = useState<'en' | 'hi' | 'hinglish'>('en');
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');

  const toggleListening = () => {
    if (!isListening) {
      setIsListening(true);
      setTranscript('Listening...');
      
      // Simulate voice recognition
      setTimeout(() => {
        const sampleQuestions = [
          "What were my sales yesterday?",
          "कल की बिक्री कैसी रही?",
          "Show me this week ka revenue",
        ];
        setTranscript(sampleQuestions[Math.floor(Math.random() * sampleQuestions.length)]);
        setIsListening(false);
        
        // Simulate AI response
        setTimeout(() => {
          const responses = [
            "Your sales yesterday totaled ₹18,500 from 52 transactions. This is 8% higher than the previous day.",
            "कल आपकी बिक्री ₹18,500 की रही जो 52 transactions से आई। यह पिछले दिन से 8% ज्यादा है।",
            "This week ka revenue hai ₹1,24,000. It's looking good!",
          ];
          setResponse(responses[Math.floor(Math.random() * responses.length)]);
          speakResponse();
        }, 1000);
      }, 2000);
    } else {
      setIsListening(false);
    }
  };

  const speakResponse = () => {
    setIsSpeaking(true);
    setTimeout(() => setIsSpeaking(false), 3000);
  };

  const languages = [
    { code: 'en', label: 'English', flag: '🇬🇧' },
    { code: 'hi', label: 'हिंदी', flag: '🇮🇳' },
    { code: 'hinglish', label: 'Hinglish', flag: '🇮🇳' },
  ];

  return (
    <MainLayout title="Voice Vyapaar" subtitle="Ask questions about your business using voice">
      <div className="max-w-4xl mx-auto">
        {/* Info Banner */}
        <div className="bg-gradient-to-r from-paytm-blue to-paytm-secondary-blue rounded-xl p-6 mb-6 text-white">
          <div className="flex items-center space-x-3">
            <Mic size={32} />
            <div>
              <h2 className="text-xl font-bold mb-1">Voice-Powered Business Intelligence</h2>
              <p className="text-white/80">Speak naturally in English, Hindi, or Hinglish</p>
            </div>
          </div>
        </div>

        {/* Language Selector */}
        <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6 mb-6">
          <div className="flex items-center space-x-2 mb-4">
            <Languages size={20} className="text-paytm-blue" />
            <h3 className="font-semibold text-paytm-navy dark:text-dark-text">Select Language</h3>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code as any)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  language === lang.code
                    ? 'border-paytm-blue bg-paytm-blue/5'
                    : 'border-paytm-border dark:border-dark-border hover:border-paytm-blue/50'
                }`}
              >
                <div className="text-3xl mb-2">{lang.flag}</div>
                <p className="font-medium text-paytm-navy dark:text-dark-text">{lang.label}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Voice Interface */}
        <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-8 mb-6">
          <div className="flex flex-col items-center">
            {/* Microphone Button */}
            <button
              onClick={toggleListening}
              className={`w-32 h-32 rounded-full flex items-center justify-center transition-all mb-6 ${
                isListening
                  ? 'bg-red-500 hover:bg-red-600 animate-pulse'
                  : 'bg-paytm-blue hover:bg-paytm-secondary-blue'
              } shadow-lg`}
            >
              {isListening ? (
                <MicOff size={48} className="text-white" />
              ) : (
                <Mic size={48} className="text-white" />
              )}
            </button>

            <p className="text-center text-paytm-text/60 dark:text-dark-text-secondary mb-6">
              {isListening ? 'Listening... Speak now' : 'Tap the microphone to start'}
            </p>

            {/* Transcript */}
            {transcript && (
              <div className="w-full bg-paytm-light-bg dark:bg-dark-bg rounded-lg p-4 mb-4">
                <p className="text-xs text-paytm-text/60 dark:text-dark-text-secondary mb-1">You said:</p>
                <p className="text-paytm-navy dark:text-dark-text font-medium">{transcript}</p>
              </div>
            )}

            {/* Response */}
            {response && (
              <div className="w-full bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs text-paytm-text/60 dark:text-dark-text-secondary">AI Response:</p>
                  {isSpeaking ? (
                    <Volume2 size={16} className="text-paytm-blue animate-pulse" />
                  ) : (
                    <VolumeX size={16} className="text-paytm-text/40" />
                  )}
                </div>
                <p className="text-paytm-navy dark:text-dark-text">{response}</p>
              </div>
            )}
          </div>
        </div>

        {/* Sample Questions */}
        <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6 mb-6">
          <h3 className="font-semibold text-paytm-navy dark:text-dark-text mb-4">Try asking:</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              "What were my sales today?",
              "कल की बिक्री कैसी रही?",
              "Show me this week ka revenue",
              "Which day has highest sales?",
              "मेरा best selling day कौन सा है?",
              "How many transactions yesterday?",
            ].map((q, i) => (
              <div key={i} className="p-3 bg-paytm-light-bg dark:bg-dark-bg rounded-lg text-sm text-paytm-text dark:text-dark-text">
                "{q}"
              </div>
            ))}
          </div>
        </div>

        {/* Demo Note */}
        <div className="p-4 bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 rounded-xl">
          <p className="text-sm text-amber-800 dark:text-amber-300">
            <strong>Demo Mode:</strong> This is a simulated voice interface. In production, it will use browser's 
            Speech Recognition API and Text-to-Speech to provide a fully functional multilingual voice assistant 
            for your business queries.
          </p>
        </div>
      </div>
    </MainLayout>
  );
};
