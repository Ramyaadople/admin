"use client";

import { FiMessageSquare } from "react-icons/fi";

export default function ChatbotLogsPage() {
  return (
    <div className="flex flex-col h-full w-full p-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-cyan-50 dark:bg-cyan-900/20">
          <FiMessageSquare className="text-cyan-600 dark:text-cyan-400" size={20} />
        </div>

        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
            Chatbot Logs
          </h1>

          <p className="text-sm text-gray-500 dark:text-gray-400">
            Monitor chatbot conversations and interaction history
          </p>
        </div>
      </div>

      <div className="border-b border-gray-200 dark:border-gray-700 mb-8" />

      {/* Coming Soon Card */}
      <div className="flex flex-col items-center justify-center flex-1 min-h-[400px]">
        <div className="flex flex-col items-center gap-4 max-w-md text-center p-10 rounded-2xl border border-dashed border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800/40">

          <div className="flex items-center justify-center w-16 h-16 rounded-full bg-cyan-100 dark:bg-cyan-900/30">
            <FiMessageSquare className="text-cyan-500 dark:text-cyan-400" size={28} />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-1">
              Coming Soon
            </h2>

            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              Chatbot Logs functionality is under development. Soon you will be
              able to view conversation histories, monitor chatbot responses,
              and analyze user interactions for better insights.
            </p>
          </div>

          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300">
            🤖 In Development
          </span>

        </div>
      </div>
    </div>
  );
}