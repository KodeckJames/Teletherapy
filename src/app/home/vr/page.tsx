'use client'
import React, { useState } from 'react'
import {
  Glasses,
  Settings,
  Volume2,
  Sun,
  Waves,
  Wind,
  Mountain,
  Trees,
  Sparkles,
  Play,
  Pause,
  RotateCcw,
  Headphones,
  Eye,
  Gauge,
  Zap,
  MonitorPlay,
} from 'lucide-react'
import { cn } from '@/lib/utils'

type Environment = 'forest' | 'beach' | 'mountain' | 'space'

export default function VRPage() {
  const [selectedEnvironment, setSelectedEnvironment] =
    useState<Environment>('forest')
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(70)
  const [brightness, setBrightness] = useState(80)
  const [immersion, setImmersion] = useState(85)

  const environments = [
    {
      id: 'forest' as Environment,
      name: 'Peaceful Forest',
      icon: Trees,
      description: 'Serene woodland with gentle birdsong',
      gradient: 'from-green-500 to-emerald-600',
      bgGradient: 'from-green-500/20 to-emerald-600/20',
    },
    {
      id: 'beach' as Environment,
      name: 'Calm Beach',
      icon: Waves,
      description: 'Relaxing ocean waves and sunset',
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-500/20 to-cyan-500/20',
    },
    {
      id: 'mountain' as Environment,
      name: 'Mountain Peak',
      icon: Mountain,
      description: 'Tranquil mountain vista',
      gradient: 'from-slate-500 to-blue-600',
      bgGradient: 'from-slate-500/20 to-blue-600/20',
    },
    {
      id: 'space' as Environment,
      name: 'Cosmic Space',
      icon: Sparkles,
      description: 'Infinite peaceful cosmos',
      gradient: 'from-purple-600 to-pink-600',
      bgGradient: 'from-purple-600/20 to-pink-600/20',
    },
  ]

  const currentEnv = environments.find((env) => env.id === selectedEnvironment)!

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-6 border-b border-border/40">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl shadow-lg">
              <Glasses className="h-6 w-6 text-white" />
            </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-background animate-pulse"></div>
          </div>
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              VR Therapy Sessions
            </h1>
            <p className="text-sm text-muted-foreground">
              Immersive virtual reality relaxation environments
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/30 flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-xs font-medium text-green-600 dark:text-green-400">
              VR Ready
            </span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main VR Display */}
          <div className="lg:col-span-2 space-y-6">
            {/* VR Viewport */}
            <div className="relative group">
              {/* Animated gradient background */}
              <div
                className={cn(
                  'absolute inset-0 bg-gradient-to-br rounded-3xl blur-3xl transition-all duration-1000 opacity-50',
                  currentEnv.bgGradient
                )}
              ></div>

              <div className="relative bg-card/80 backdrop-blur-sm rounded-2xl border-2 border-border/50 overflow-hidden shadow-2xl">
                {/* VR Screen Header */}
                <div className="px-6 py-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-b border-border/50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <MonitorPlay className="h-5 w-5 text-purple-500" />
                    <div>
                      <h3 className="font-semibold text-sm">
                        {currentEnv.name}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {currentEnv.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="p-2 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg hover:shadow-xl text-white"
                    >
                      {isPlaying ? (
                        <Pause className="h-4 w-4" />
                      ) : (
                        <Play className="h-4 w-4" />
                      )}
                    </button>
                    <button className="p-2 rounded-lg bg-muted hover:bg-muted/80 transition-all">
                      <RotateCcw className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* VR Display Area */}
                <div
                  className={cn(
                    'relative h-[500px] bg-gradient-to-br transition-all duration-1000',
                    currentEnv.gradient,
                    'flex items-center justify-center'
                  )}
                >
                  {/* Ambient particles effect */}
                  <div className="absolute inset-0 opacity-30">
                    <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-white rounded-full animate-pulse delay-100"></div>
                    <div className="absolute bottom-1/4 left-1/2 w-1.5 h-1.5 bg-white rounded-full animate-pulse delay-200"></div>
                    <div className="absolute top-2/3 right-1/4 w-1 h-1 bg-white rounded-full animate-pulse delay-300"></div>
                  </div>

                  <div className="relative z-10 text-center space-y-6">
                    <div className="inline-flex p-6 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                      <currentEnv.icon className="h-16 w-16 text-white" />
                    </div>
                    <div className="space-y-2">
                      <h2 className="text-3xl font-bold text-white drop-shadow-lg">
                        {currentEnv.name}
                      </h2>
                      <p className="text-white/90 text-lg drop-shadow">
                        {isPlaying ? 'Session in Progress' : 'Ready to Begin'}
                      </p>
                    </div>
                    {isPlaying && (
                      <div className="flex items-center justify-center gap-2 text-white/80">
                        <div className="flex gap-1">
                          <div className="w-1 h-8 bg-white rounded-full animate-pulse"></div>
                          <div className="w-1 h-10 bg-white rounded-full animate-pulse delay-75"></div>
                          <div className="w-1 h-6 bg-white rounded-full animate-pulse delay-150"></div>
                          <div className="w-1 h-12 bg-white rounded-full animate-pulse delay-200"></div>
                          <div className="w-1 h-8 bg-white rounded-full animate-pulse"></div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Session Info Bar */}
                <div className="px-6 py-4 bg-muted/50 border-t border-border/50">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Eye className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">1920x1080</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Gauge className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">90 FPS</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Zap className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">
                          {immersion}% Immersion
                        </span>
                      </div>
                    </div>
                    <div className="text-muted-foreground">
                      {isPlaying ? '⏱️ 00:00' : 'Paused'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Environment Selection */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Wind className="h-5 w-5 text-purple-500" />
                Select Environment
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {environments.map((env) => (
                  <button
                    key={env.id}
                    onClick={() => setSelectedEnvironment(env.id)}
                    className={cn(
                      'relative p-6 rounded-xl border-2 transition-all duration-300',
                      'hover:scale-105 hover:shadow-lg group',
                      selectedEnvironment === env.id
                        ? 'border-purple-500 bg-gradient-to-br from-purple-500/10 to-pink-500/10 shadow-lg'
                        : 'border-border/50 bg-card hover:border-purple-300'
                    )}
                  >
                    {selectedEnvironment === env.id && (
                      <div
                        className={cn(
                          'absolute inset-0 bg-gradient-to-br rounded-xl blur-xl opacity-20',
                          env.bgGradient
                        )}
                      ></div>
                    )}
                    <div className="relative space-y-3">
                      <div
                        className={cn(
                          'inline-flex p-3 rounded-lg bg-gradient-to-br transition-all',
                          env.gradient,
                          'group-hover:scale-110'
                        )}
                      >
                        <env.icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">{env.name}</h4>
                        <p className="text-xs text-muted-foreground mt-1">
                          {env.description}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Settings Panel */}
          <div className="space-y-6">
            {/* VR Settings */}
            <div className="bg-card rounded-xl border border-border/50 p-6 space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-border/50">
                <Settings className="h-5 w-5 text-purple-500" />
                <h3 className="font-semibold">VR Settings</h3>
              </div>

              {/* Volume Control */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <Volume2 className="h-4 w-4 text-muted-foreground" />
                    Volume
                  </label>
                  <span className="text-sm text-muted-foreground">
                    {volume}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={volume}
                  onChange={(e) => setVolume(parseInt(e.target.value))}
                  className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider-thumb"
                />
              </div>

              {/* Brightness Control */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <Sun className="h-4 w-4 text-muted-foreground" />
                    Brightness
                  </label>
                  <span className="text-sm text-muted-foreground">
                    {brightness}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={brightness}
                  onChange={(e) => setBrightness(parseInt(e.target.value))}
                  className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider-thumb"
                />
              </div>

              {/* Immersion Level */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-muted-foreground" />
                    Immersion
                  </label>
                  <span className="text-sm text-muted-foreground">
                    {immersion}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={immersion}
                  onChange={(e) => setImmersion(parseInt(e.target.value))}
                  className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider-thumb"
                />
              </div>

              {/* Audio Options */}
              <div className="space-y-3 pt-4 border-t border-border/50">
                <label className="text-sm font-medium flex items-center gap-2">
                  <Headphones className="h-4 w-4 text-muted-foreground" />
                  Audio Options
                </label>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="rounded border-border"
                    />
                    <span className="text-sm">Spatial Audio</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="rounded border-border"
                    />
                    <span className="text-sm">Ambient Sounds</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                    <input type="checkbox" className="rounded border-border" />
                    <span className="text-sm">Guided Meditation</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl border border-purple-500/30 p-6 space-y-4">
              <h3 className="font-semibold flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-purple-500" />
                Session Stats
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-card/50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">12</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    Total Sessions
                  </div>
                </div>
                <div className="text-center p-4 bg-card/50 rounded-lg">
                  <div className="text-2xl font-bold text-pink-600">45m</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    Avg Duration
                  </div>
                </div>
                <div className="text-center p-4 bg-card/50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">89%</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    Relaxation
                  </div>
                </div>
                <div className="text-center p-4 bg-card/50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">4.8★</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    Rating
                  </div>
                </div>
              </div>
            </div>

            {/* Start Button */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-full py-4 px-6 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-5 w-5" />
                  Pause Session
                </>
              ) : (
                <>
                  <Play className="h-5 w-5" />
                  Start VR Session
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        input[type='range'].slider-thumb::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(
            135deg,
            rgb(168, 85, 247) 0%,
            rgb(236, 72, 153) 100%
          );
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
        input[type='range'].slider-thumb::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(
            135deg,
            rgb(168, 85, 247) 0%,
            rgb(236, 72, 153) 100%
          );
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </div>
  )
}
