import React from 'react'
import { BotMessageSquare, Sparkles } from 'lucide-react'

export default function ChatPage() {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-3 pb-6 border-b border-border/40">
        <div className="relative">
          <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl shadow-lg">
            <BotMessageSquare className="h-6 w-6 text-white" />
          </div>
          <div className="absolute -top-1 -right-1">
            <Sparkles className="h-4 w-4 text-yellow-500 fill-yellow-500 animate-pulse" />
          </div>
        </div>
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            AI Therapy Chat
          </h1>
          <p className="text-sm text-muted-foreground">
            Chat with your AI therapist anytime, anywhere
          </p>
        </div>
      </div>

      {/* Chat Container */}
      <div className="flex-1 flex items-center justify-center py-8">
        <div className="w-full max-w-2xl">
          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="p-4 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/30 border border-blue-200 dark:border-blue-800">
              <div className="text-2xl mb-2">🔒</div>
              <h3 className="font-semibold text-sm mb-1">Private & Secure</h3>
              <p className="text-xs text-muted-foreground">
                End-to-end encrypted conversations
              </p>
            </div>
            <div className="p-4 rounded-lg bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950/30 dark:to-green-900/30 border border-green-200 dark:border-green-800">
              <div className="text-2xl mb-2">⚡</div>
              <h3 className="font-semibold text-sm mb-1">24/7 Available</h3>
              <p className="text-xs text-muted-foreground">
                Get support whenever you need it
              </p>
            </div>
            <div className="p-4 rounded-lg bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950/30 dark:to-purple-900/30 border border-purple-200 dark:border-purple-800">
              <div className="text-2xl mb-2">🧠</div>
              <h3 className="font-semibold text-sm mb-1">AI-Powered</h3>
              <p className="text-xs text-muted-foreground">
                Advanced therapeutic techniques
              </p>
            </div>
          </div>

          {/* Chat Interface */}
          <div className="relative">
            {/* Decorative gradient background */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-blue-500/10 rounded-3xl blur-3xl -z-10" />

            <div className="relative bg-background/80 backdrop-blur-sm rounded-2xl border-2 border-border/50 shadow-2xl overflow-hidden">
              {/* Chat Header Bar */}
              <div className="px-6 py-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-b border-border/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                      <BotMessageSquare className="h-5 w-5 text-white" />
                    </div>
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-background"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm">AI Therapist</h3>
                    <p className="text-xs text-green-600 dark:text-green-400">
                      ● Online
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                </div>
              </div>

              {/* Iframe Container */}
              <div className="p-6 bg-gradient-to-b from-background to-muted/20">
                <iframe
                  src="https://automatic.chat/chats/cmhxtevxv01a68iafnvh1lnql"
                  className="w-full h-[600px] rounded-xl border border-border/30"
                  style={{
                    boxShadow:
                      'rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(150, 150, 150, 0.05) 0px 0px 0px 1px',
                  }}
                ></iframe>
              </div>
            </div>
          </div>

          {/* Bottom Info */}
          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              🔐 Your conversations are confidential and secure
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
