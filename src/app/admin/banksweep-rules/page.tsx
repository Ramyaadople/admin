"use client";

import { FiDollarSign } from "react-icons/fi";

export default function BankSweepRulesPage() {
  return (
    <div className="flex flex-col h-full w-full p-8">
      
      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-green-50 dark:bg-green-900/20">
          <FiDollarSign className="text-green-600 dark:text-green-400" size={20} />
        </div>

        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
            BankSweep Rules
          </h1>

          <p className="text-sm text-gray-500 dark:text-gray-400">
            Manage bank sweep rules and automated fund transfer policies
          </p>
        </div>
      </div>

      <div className="border-b border-gray-200 dark:border-gray-700 mb-8" />

      {/* Coming Soon Card */}
      <div className="flex flex-col items-center justify-center flex-1 min-h-[400px]">
        <div className="flex flex-col items-center gap-4 max-w-md text-center p-10 rounded-2xl border border-dashed border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800/40">

          <div className="flex items-center justify-center w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30">
            <FiDollarSign className="text-green-500 dark:text-green-400" size={28} />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-1">
              Coming Soon
            </h2>

            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              BankSweep Rules management is currently under development. Soon
              you will be able to configure sweep thresholds, manage bank
              policies, and automate fund transfer rules between accounts.
            </p>
          </div>

          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300">
            🏦 In Development
          </span>

        </div>
      </div>
    </div>
  );
}